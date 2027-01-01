/* Interactive 3D WebGL Corridor & Station Visualizer
 * Lazy-loads MapLibre GL JS + Three.js on first switch to 3D mode (R-40).
 * Renders true geo-positioned 3D surface architecture (Cendere Viaduct, canopies,
 * skybridge, headhouses) and translucent X-ray underground structures (shafts,
 * concourses, line-colored caverns, TBM tubes) across all 14 stations.
 */

import { STATION_EXITS } from './data/exits.js';

const MAPLIBRE_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
const MAPLIBRE_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
const THREE_ESM = 'https://unpkg.com/three@0.164.1/build/three.module.js';

const ORIGIN_LNG = 28.915;
const ORIGIN_LAT = 41.072;

let enginePromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (window.maplibregl) {
      resolve(window.maplibregl);
      return;
    }
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.maplibregl));
      existing.addEventListener('error', () => reject(new Error('MapLibre script failed')));
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve(window.maplibregl);
    s.onerror = () => reject(new Error('MapLibre GL JS could not be loaded'));
    document.head.appendChild(s);
  });
}

function loadCssOnce(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

async function load3DEngines() {
  if (enginePromise) return enginePromise;
  enginePromise = (async () => {
    loadCssOnce(MAPLIBRE_CSS);
    const [maplibregl, THREE] = await Promise.all([
      loadScriptOnce(MAPLIBRE_JS),
      import(THREE_ESM)
    ]);
    if (!maplibregl || !THREE) {
      throw new Error('3D engine modules unavailable');
    }
    return { maplibregl, THREE };
  })();
  return enginePromise;
}

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function toLngLatLine(latLonArr) {
  return (latLonArr || []).map(([lat, lon]) => [lon, lat]);
}

function computeStationTangentRad(st, geometry, llToLocal) {
  const allTracks = [
    ...(geometry.tracks.m2BranchExisting || []),
    ...(geometry.tracks.m2ExtFull || []),
    ...(geometry.tracks.m2VisionExt || [])
  ];
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < allTracks.length; i++) {
    const [lat, lon] = allTracks[i];
    const d = (lat - st.lat) ** 2 + (lon - st.lon) ** 2;
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  const p0 = allTracks[Math.max(0, bestIdx - 1)];
  const p1 = allTracks[Math.min(allTracks.length - 1, bestIdx + 1)];
  const a = llToLocal(p0[0], p0[1], 0);
  const b = llToLocal(p1[0], p1[1], 0);
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  if (Math.hypot(dx, dz) < 0.1) return 0;
  // Angle in Three.js Y-up space where local +X aligns with corridor tangent
  return Math.atan2(-dz, dx);
}

function buildMapStyle(basemap) {
  return {
    version: 8,
    sources: {
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '&copy; OpenStreetMap contributors'
      },
      satellite: {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        attribution: 'Tiles &copy; Esri'
      }
    },
    layers: [
      {
        id: 'basemap-osm',
        type: 'raster',
        source: 'osm',
        layout: { visibility: basemap === 'osm' ? 'visible' : 'none' }
      },
      {
        id: 'basemap-satellite',
        type: 'raster',
        source: 'satellite',
        layout: { visibility: basemap === 'satellite' ? 'visible' : 'none' }
      }
    ]
  };
}

export class Corridor3DController {
  constructor({ container, geometry, stations, onSelectStation, getLang, getState }) {
    this.container = container;
    this.geometry = geometry;
    this.stations = stations;
    this.onSelectStation = onSelectStation;
    this.getLang = getLang;
    this.getState = getState;

    this.map = null;
    this.THREE = null;
    this.maplibregl = null;
    this.markers = new Map();
    this.exitMarkers = [];
    this.stationGroups = new Map();
    this.highlightRings = new Map();
    this.xrayEnabled = true;
    this.orbitActive = false;
    this.orbitRaf = null;
    this.selectedStationId = null;
    this.isReady = false;
    this.stationBearingsDeg = new Map();
    this.undergroundOpacityMaterials = [];
    this.undergroundScene = null;
    this.surfaceScene = null;
    this.renderer = null;
  }

  async init() {
    if (this.isReady) {
      this.resize();
      return;
    }
    if (!checkWebGLSupport()) {
      throw new Error('WebGL not supported');
    }
    const { maplibregl, THREE } = await load3DEngines();
    this.maplibregl = maplibregl;
    this.THREE = THREE;

    const st0 = this.getState();
    this.map = new maplibregl.Map({
      container: this.container,
      style: buildMapStyle(st0.basemap || 'osm'),
      center: [ORIGIN_LNG, ORIGIN_LAT],
      zoom: 12.2,
      pitch: 56,
      bearing: -16,
      maxPitch: 75,
      antialias: true
    });

    this.map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-left');

    this.map.on('mousedown', () => this.stopOrbit());
    this.map.on('touchstart', () => this.stopOrbit());
    this.map.on('wheel', () => this.stopOrbit());

    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => resolve(), 6000);
      this.map.once('load', () => {
        clearTimeout(timer);
        resolve();
      });
      this.map.once('error', (e) => {
        if (!this.isReady && e?.error?.message?.includes('WebGL')) {
          clearTimeout(timer);
          reject(e.error);
        }
      });
    });

    this._addSurfaceGuideLayers();
    this._addCustomThreeLayer();
    this._addStationMarkers();
    this.map.on('zoom', () => this._updatePinDensity());
    this._updatePinDensity();
    this.syncLayers();
    this.isReady = true;
  }

  _updatePinDensity() {
    if (!this.map) return;
    const compact = this.map.getZoom() < 14.3;
    this.markers.forEach(({ btn }, id) => {
      btn.classList.toggle('is-compact', compact && id !== this.selectedStationId);
    });
  }

  _addSurfaceGuideLayers() {
    const g = this.geometry.tracks;
    const contextFeatures = [
      { key: 'm2Trunk', color: '#059A4D', width: 3 },
      { key: 'm7', color: '#F490B3', width: 3 },
      { key: 'm1b', color: '#E3262A', width: 3 },
      { key: 'm3', color: '#00A9E0', width: 3 },
      { key: 't4', color: '#F47920', width: 2.6 },
      { key: 't5', color: '#7B72B2', width: 2.6 },
      { key: 'f3', color: '#7A745A', width: 2.6 }
    ].filter((f) => g[f.key]).map((f) => ({
      type: 'Feature',
      properties: { color: f.color, width: f.width },
      geometry: { type: 'LineString', coordinates: toLngLatLine(g[f.key]) }
    }));

    this.map.addSource('context-rail', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: contextFeatures }
    });
    this.map.addLayer({
      id: 'context-rail-layer',
      type: 'line',
      source: 'context-rail',
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['get', 'width'],
        'line-opacity': 0.72
      }
    });

    this.map.addSource('m2-ibb-surface', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', geometry: { type: 'LineString', coordinates: toLngLatLine(g.m2BranchExisting) } },
          { type: 'Feature', geometry: { type: 'LineString', coordinates: toLngLatLine(g.m2ExtFull) } }
        ]
      }
    });
    this.map.addLayer({
      id: 'm2-ibb-surface-layer',
      type: 'line',
      source: 'm2-ibb-surface',
      paint: {
        'line-color': '#059A4D',
        'line-width': 4,
        'line-opacity': 0.65
      }
    });

    this.map.addSource('m2-vision-surface', {
      type: 'geojson',
      data: {
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: toLngLatLine(g.m2VisionExt) }
      }
    });
    this.map.addLayer({
      id: 'm2-vision-surface-layer',
      type: 'line',
      source: 'm2-vision-surface',
      paint: {
        'line-color': '#059A4D',
        'line-width': 4,
        'line-dasharray': [2.2, 1.8],
        'line-opacity': 0.65
      }
    });
  }

  _addCustomThreeLayer() {
    const THREE = this.THREE;
    const maplibregl = this.maplibregl;
    const originMerc = maplibregl.MercatorCoordinate.fromLngLat([ORIGIN_LNG, ORIGIN_LAT], 0);
    const originScale = originMerc.meterInMercatorCoordinateUnits();

    const llToLocal = (lat, lon, altM = 0) => {
      const m = maplibregl.MercatorCoordinate.fromLngLat([lon, lat], 0);
      return new THREE.Vector3(
        (m.x - originMerc.x) / originScale,
        altM,
        (m.y - originMerc.y) / originScale
      );
    };

    const undergroundScene = new THREE.Scene();
    const surfaceScene = new THREE.Scene();
    this.undergroundScene = undergroundScene;
    this.surfaceScene = surfaceScene;

    const addLights = (scene) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.85));
      const dir1 = new THREE.DirectionalLight(0xffffff, 0.78);
      dir1.position.set(140, 260, 120);
      scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0xdbeafe, 0.42);
      dir2.position.set(-160, 120, -140);
      scene.add(dir2);
    };
    addLights(undergroundScene);
    addLights(surfaceScene);

    // Build 3D corridor tunnels & Cendere viaduct deck
    this._buildCorridorTubesAndViaduct(THREE, llToLocal, undergroundScene, surfaceScene);

    // Build all 14 bespoke 3D station structures
    this.stations.forEach((st) => {
      const pos = llToLocal(st.lat, st.lon, 0);
      const rotY = computeStationTangentRad(st, this.geometry, llToLocal);
      // Store camera inspection bearing angled ~38 deg off track axis
      const bearingDeg = ((-rotY * 180) / Math.PI + 38) % 360;
      this.stationBearingsDeg.set(st.id, bearingDeg);

      const uGroup = new THREE.Group();
      uGroup.position.set(pos.x, 0, pos.z);
      uGroup.rotation.y = rotY;

      const sGroup = new THREE.Group();
      sGroup.position.set(pos.x, 0, pos.z);
      sGroup.rotation.y = rotY;

      this._buildStation3D(THREE, st, uGroup, sGroup);
      this._buildReal3DExits(THREE, st, pos, undergroundScene, surfaceScene, llToLocal);

      undergroundScene.add(uGroup);
      surfaceScene.add(sGroup);
      this.stationGroups.set(st.id, { uGroup, sGroup });
    });

    const rotX = new THREE.Matrix4().makeRotationX(Math.PI / 2);
    const scaleM = new THREE.Matrix4().makeScale(originScale, -originScale, originScale);
    const transM = new THREE.Matrix4().makeTranslation(originMerc.x, originMerc.y, originMerc.z);
    const modelMatrix = new THREE.Matrix4().multiplyMatrices(transM, scaleM).multiply(rotX);

    const camera = new THREE.Camera();
    const self = this;

    const customLayer = {
      id: 'm2-3d-stations',
      type: 'custom',
      renderingMode: '3d',
      onAdd(map, gl) {
        self.renderer = new THREE.WebGLRenderer({
          canvas: map.getCanvas(),
          context: gl,
          antialias: true
        });
        self.renderer.autoClear = false;
      },
      render(gl, matrix) {
        const m = new THREE.Matrix4().fromArray(matrix);
        camera.projectionMatrix = m.multiply(modelMatrix);
        self.renderer.resetState();

        // Pass 1: Underground X-Ray structures cleanly visible through the map surface
        if (self.xrayEnabled) {
          gl.clear(gl.DEPTH_BUFFER_BIT);
          self.renderer.render(undergroundScene, camera);
        }

        // Pass 2: Above-ground structures (viaduct, canopies, skybridge, street headhouses)
        gl.clear(gl.DEPTH_BUFFER_BIT);
        self.renderer.render(surfaceScene, camera);

        if (self.orbitActive) {
          self.map.triggerRepaint();
        }
      }
    };

    this.map.addLayer(customLayer);
  }

  _registerUndergroundMat(mat, baseOpacity = 0.88) {
    mat.transparent = true;
    mat.opacity = baseOpacity;
    mat._baseOpacity = baseOpacity;
    this.undergroundOpacityMaterials.push(mat);
    return mat;
  }

  _addBoxWithEdges(THREE, parent, w, h, d, x, y, z, color, edgeColor, isUnderground = false, opacity = 0.9) {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.45,
      metalness: 0.1
    });
    if (isUnderground) this._registerUndergroundMat(mat, opacity);
    else if (opacity < 1) {
      mat.transparent = true;
      mat.opacity = opacity;
    }
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);

    if (edgeColor !== null) {
      const edges = new THREE.EdgesGeometry(geom);
      const lineMat = new THREE.LineBasicMaterial({ color: edgeColor });
      if (isUnderground) this._registerUndergroundMat(lineMat, Math.min(1, opacity + 0.08));
      const wire = new THREE.LineSegments(edges, lineMat);
      wire.position.set(x, y, z);
      parent.add(wire);
    }
    return mesh;
  }

  _addCavern(THREE, parent, length, width, height, x, y, z, color, edgeColor = 0x0e1e36, dashed = false) {
    // Arched roof NATM or cut-and-cover station cavern volume
    this._addBoxWithEdges(THREE, parent, length, height * 0.72, width, x, y, z, color, edgeColor, true, dashed ? 0.84 : 0.9);
    const roofGeo = new THREE.CylinderGeometry(width * 0.5, width * 0.5, length, 14, 1, false, 0, Math.PI);
    roofGeo.rotateZ(Math.PI / 2);
    const roofMat = this._registerUndergroundMat(
      new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.12 }),
      dashed ? 0.76 : 0.86
    );
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.scale.set(1, (height * 0.42) / (width * 0.5), 1);
    roof.position.set(x, y + height * 0.36, z);
    parent.add(roof);
  }

  _addHeadhouse(THREE, parent, x, z, curbH = 0, labelGreen = true) {
    // Grounded modern Metro İstanbul glass-and-navy entrance pavilion
    if (curbH > 0) {
      this._addBoxWithEdges(THREE, parent, 18, curbH, 12, x, curbH * 0.5, z, 0x0e1e36, 0x334155, false, 1);
    }
    const baseY = curbH;
    // Glass enclosure
    this._addBoxWithEdges(THREE, parent, 14, 4.2, 8.5, x, baseY + 2.1, z, 0xdbeafe, 0x0e1e36, false, 0.78);
    // Dark navy cantilevered roof canopy
    this._addBoxWithEdges(THREE, parent, 16.5, 0.8, 10.5, x, baseY + 4.5, z, 0x0e1e36, 0x1e293b, false, 1);
    // Official M2 green fascia accent strip
    if (labelGreen) {
      this._addBoxWithEdges(THREE, parent, 16.8, 0.65, 10.8, x, baseY + 5.15, z, 0x059a4d, null, false, 1);
      // M2 entrance totem pylon
      this._addBoxWithEdges(THREE, parent, 1.4, 7.2, 1.4, x + 9.2, baseY + 3.6, z, 0x0e1e36, null, false, 1);
      this._addBoxWithEdges(THREE, parent, 2.0, 2.0, 2.0, x + 9.2, baseY + 7.6, z, 0x04783b, null, false, 1);
    }
  }

  _buildCorridorTubesAndViaduct(THREE, llToLocal, undergroundScene, surfaceScene) {
    const g = this.geometry.tracks;
    const stationDepthLookup = (lat, lon) => {
      let best = this.stations[0];
      let dBest = Infinity;
      let second = this.stations[1];
      let dSecond = Infinity;
      for (const s of this.stations) {
        const d = Math.hypot(lat - s.lat, lon - s.lon);
        if (d < dBest) {
          second = best;
          dSecond = dBest;
          best = s;
          dBest = d;
        } else if (d < dSecond) {
          second = s;
          dSecond = d;
        }
      }
      const w = dBest / (dBest + dSecond + 1e-9);
      const d1 = best.structure === 'viaduct' ? -18 : best.depthM;
      const d2 = second.structure === 'viaduct' ? -18 : second.depthM;
      return d1 * (1 - w) + d2 * w;
    };

    const buildSubsurfaceTube = (coords, color, dashed) => {
      if (!coords || coords.length < 2) return;
      const pts = coords.map(([lat, lon]) => llToLocal(lat, lon, Math.min(-10, stationDepthLookup(lat, lon))));
      const curve = new THREE.CatmullRomCurve3(pts);
      const segs = Math.max(24, coords.length * 2);
      if (!dashed) {
        const geo = new THREE.TubeGeometry(curve, segs, 3.6, 8, false);
        const mat = this._registerUndergroundMat(
          new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15 }),
          0.74
        );
        undergroundScene.add(new THREE.Mesh(geo, mat));
      } else {
        // Dashed 3D tunnel segments for Vision Extension
        const totalSteps = Math.max(28, Math.floor(coords.length * 0.9));
        for (let i = 0; i < totalSteps; i += 2) {
          const t0 = i / totalSteps;
          const t1 = Math.min(1, (i + 1.15) / totalSteps);
          const subPts = [curve.getPoint(t0), curve.getPoint((t0 + t1) / 2), curve.getPoint(t1)];
          const subCurve = new THREE.CatmullRomCurve3(subPts);
          const geo = new THREE.TubeGeometry(subCurve, 4, 3.5, 7, false);
          const mat = this._registerUndergroundMat(
            new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1 }),
            0.72
          );
          undergroundScene.add(new THREE.Mesh(geo, mat));
        }
      }
    };

    buildSubsurfaceTube(g.m2BranchExisting, 0x059a4d, false);
    buildSubsurfaceTube(g.m2ExtTunnelEast, 0x059a4d, false);
    buildSubsurfaceTube(g.m2ExtTunnelWest, 0x059a4d, false);
    buildSubsurfaceTube(g.m2VisionExt, 0x059a4d, true);

    // Full 553 m Elevated Cendere Metro Viaduct (+17 m deck above valley floor)
    if (g.m2ExtViaduct && g.m2ExtViaduct.length > 2) {
      const vPts = g.m2ExtViaduct.map(([lat, lon], idx) => {
        // Gentle ramp at portals up to +17 m across the valley floor
        const u = idx / (g.m2ExtViaduct.length - 1);
        const h = u < 0.08 ? 4 + (u / 0.08) * 13 : (u > 0.92 ? 4 + ((1 - u) / 0.08) * 13 : 17);
        return llToLocal(lat, lon, h);
      });
      const vCurve = new THREE.CatmullRomCurve3(vPts);
      const deckGeo = new THREE.TubeGeometry(vCurve, 44, 5.2, 6, false);
      const deckMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.55, metalness: 0.15 });
      const deckMesh = new THREE.Mesh(deckGeo, deckMat);
      surfaceScene.add(deckMesh);

      const railGeo = new THREE.TubeGeometry(vCurve, 44, 2.2, 6, false);
      const railMat = new THREE.MeshStandardMaterial({ color: 0x059a4d, roughness: 0.4 });
      const railMesh = new THREE.Mesh(railGeo, railMat);
      railMesh.position.y = 3.6;
      surfaceScene.add(railMesh);

      // Shoulder piers ONLY (explicitly skip mid-span indices 0.38..0.62 over active Kağıthane Stream!)
      [0.14, 0.28, 0.72, 0.86].forEach((u) => {
        const pt = vCurve.getPoint(u);
        const pier = new THREE.Mesh(
          new THREE.BoxGeometry(5.5, pt.y, 6.5),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.7 })
        );
        pier.position.set(pt.x, pt.y * 0.5, pt.z);
        surfaceScene.add(pier);
      });
    }
  }

  _buildStation3D(THREE, st, uGroup, sGroup) {
    const isVision = st.status === 'vision';
    const d = st.depthM; // negative for underground, +17 for viaduct

    // Subtle ground cut-frame around underground stations to anchor subsurface X-ray reading
    if (st.structure !== 'viaduct') {
      const cutFrame = new THREE.Mesh(
        new THREE.PlaneGeometry(148, 48),
        this._registerUndergroundMat(
          new THREE.MeshBasicMaterial({ color: 0x0e1e36, side: THREE.DoubleSide }),
          0.18
        )
      );
      cutFrame.rotation.x = -Math.PI / 2;
      cutFrame.position.y = -0.35;
      uGroup.add(cutFrame);
    }

    // Selection beacon ring on surface (hidden unless selected)
    const ringGeo = new THREE.RingGeometry(24, 29, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x059a4d, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.6;
    ringMesh.visible = false;
    sGroup.add(ringMesh);
    this.highlightRings.set(st.id, ringMesh);

    switch (st.id) {
      case 'sanayi': {
        // Twin parallel NATM caverns (Mainline + Branch) + wide B1/B2 concourse
        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 28, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 86, 4.5, 34, 0, -18, 0, 0xf1f5f9, 0x0e1e36, true, 0.8);
        this._addCavern(THREE, uGroup, 134, 18, 9, 0, -28, -12, 0x059a4d, 0x0e1e36);
        this._addCavern(THREE, uGroup, 128, 13, 8.5, 0, -28, 14, 0x04783b, 0x0e1e36);
        this._addBoxWithEdges(THREE, uGroup, 10, 26, 8, -26, -14, 0, 0x334155, 0x0e1e36, true, 0.62);
        this._addBoxWithEdges(THREE, uGroup, 10, 26, 8, 26, -14, 0, 0x334155, 0x0e1e36, true, 0.62);
        break;
      }
      case 'seyrantepe': {
        // 5-level B1-B5 stack + B3 M2 cavern + B5 150m stadium underpass -> F3 viaduct
        this._addBoxWithEdges(THREE, sGroup, 42, 7, 14, 0, 12, -88, 0x7a745a, 0x0e1e36, false, 0.94);
        this._addBoxWithEdges(THREE, sGroup, 4, 11, 4, -14, 5.5, -88, 0x64748b, null, false, 1);
        this._addBoxWithEdges(THREE, sGroup, 4, 11, 4, 14, 5.5, -88, 0x64748b, null, false, 1);
        this._addBoxWithEdges(THREE, uGroup, 76, 5, 22, 0, -10, 0, 0xffffff, 0x0e1e36, true, 0.82);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -27, 0, 0x059a4d, 0x0e1e36);
        this._addBoxWithEdges(THREE, uGroup, 72, 6, 22, 0, -40, 0, 0xfef3c7, 0x92400e, true, 0.85);
        this._addBoxWithEdges(THREE, uGroup, 14, 5, 92, 0, -40, -44, 0xfde68a, 0x92400e, true, 0.84);
        this._addBoxWithEdges(THREE, uGroup, 12, 42, 12, 0, -20, -88, 0x7a745a, 0x0e1e36, true, 0.72);
        break;
      }
      case 'atlas-vadi': {
        // Arched glass-and-steel M2 station canopy directly on the +17m Cendere viaduct deck
        const roofGeo = new THREE.CylinderGeometry(11.5, 11.5, 128, 16, 1, false, 0, Math.PI);
        roofGeo.rotateZ(Math.PI / 2);
        const roofMat = new THREE.MeshStandardMaterial({ color: 0xd1fae5, roughness: 0.25, metalness: 0.15, transparent: true, opacity: 0.86 });
        const canopy = new THREE.Mesh(roofGeo, roofMat);
        canopy.position.set(0, 21.5, 0);
        sGroup.add(canopy);
        this._addBoxWithEdges(THREE, sGroup, 132, 3.2, 22, 0, 19.5, 0, 0xfef3c7, 0x92400e, false, 1);
        this._addBoxWithEdges(THREE, sGroup, 132, 1.2, 23, 0, 21.6, 0, 0x059a4d, null, false, 1);
        this._addBoxWithEdges(THREE, sGroup, 26, 4.5, 18, -36, 4.5, 16, 0x0e1e36, 0x334155, false, 0.96);
        this._addBoxWithEdges(THREE, sGroup, 14, 16, 12, -36, 12, 13, 0xdbeafe, 0x04783b, false, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 14, 18, 16, -46, -9, 0, 0x94a3b8, 0x475569, true, 0.78);
        this._addBoxWithEdges(THREE, uGroup, 14, 18, 16, 46, -9, 0, 0x94a3b8, 0x475569, true, 0.78);
        break;
      }
      case 'alibeykoy-otogar': {
        // Existing at-grade T5 shelter + flood plane + elevated +15m green skybridge + east-hill diaphragm box
        this._addBoxWithEdges(THREE, sGroup, 74, 4.2, 12, 0, 2.2, -34, 0x7b72b2, 0x0e1e36, false, 0.94);
        const floodPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(110, 44),
          new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
        );
        floodPlane.rotation.x = -Math.PI / 2;
        floodPlane.position.set(0, 0.5, -34);
        sGroup.add(floodPlane);
        this._addBoxWithEdges(THREE, sGroup, 10, 3.4, 44, 0, 14, -12, 0x059a4d, 0x0e1e36, false, 0.95);
        this._addBoxWithEdges(THREE, sGroup, 10, 12, 6, 0, 6.5, -30, 0x04783b, 0x0e1e36, false, 0.92);
        this._addBoxWithEdges(THREE, uGroup, 88, 28, 26, 0, -14.5, 10, 0xe8f5ee, 0x04783b, true, 0.55);
        this._addCavern(THREE, uGroup, 130, 20, 9.5, 0, -29, 10, 0x059a4d, 0x04783b, true);
        this._addBoxWithEdges(THREE, uGroup, 20, 7, 16, -24, -34, -14, 0x1d4ed8, 0x0e1e36, true, 0.78);
        break;
      }
      case 'circir': {
        // Shared M7 & M2 B1 concourse + existing M7 pink cavern (-29m) + transfer core + planned M2 (-62m)
        this._addBoxWithEdges(THREE, uGroup, 102, 5.5, 24, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.84);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -29, 0, 0xf490b3, 0x9d174d);
        this._addBoxWithEdges(THREE, uGroup, 18, 56, 16, 32, -31, 0, 0xd1fae5, 0x04783b, true, 0.78);
        this._addCavern(THREE, uGroup, 136, 20, 9.5, 0, -62, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'vialand': {
        // Deepest -71m shaft + B1 concourse + cavern (valley adit & AVM indoor tunnel built from exact exit coords!)
        this._addBoxWithEdges(THREE, uGroup, 78, 5.5, 22, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 22, 66, 18, 0, -35, 0, 0xd1fae5, 0x04783b, true, 0.72);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -71, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'gaziosmanpasa': {
        // District hub: surface İETT bus terminal canopy + huge B1 concourse + twin 5+5 -69m lift towers
        this._addBoxWithEdges(THREE, sGroup, 52, 4.5, 16, 0, 2.5, -18, 0xfef3c7, 0x92400e, false, 0.96);
        this._addBoxWithEdges(THREE, uGroup, 114, 6.5, 32, 0, -10, 0, 0xffffff, 0x04783b, true, 0.84);
        this._addBoxWithEdges(THREE, uGroup, 18, 62, 16, -26, -37, 0, 0xd1fae5, 0x04783b, true, 0.76);
        this._addBoxWithEdges(THREE, uGroup, 18, 62, 16, 26, -37, 0, 0xd1fae5, 0x04783b, true, 0.76);
        this._addCavern(THREE, uGroup, 140, 23, 10, 0, -69, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'bosna-cukurcesme': {
        // At-grade orange T4 median tram stop + B1 transfer underpass + -43m M2 Vision cavern
        this._addBoxWithEdges(THREE, sGroup, 72, 4.2, 11, 0, 2.2, 0, 0xf47920, 0x0e1e36, false, 0.95);
        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 28, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 18, 36, 14, 0, -24, 0, 0xd1fae5, 0x04783b, true, 0.74);
        this._addCavern(THREE, uGroup, 132, 20, 9.5, 0, -43, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'adapark': {
        // Sunken green daylight park atrium + 4-level escalator core + -42m cavern
        this._addBoxWithEdges(THREE, sGroup, 34, 1.4, 20, -26, 0.7, 0, 0x16a34a, 0x0e1e36, false, 0.88);
        this._addBoxWithEdges(THREE, uGroup, 30, 10, 18, -26, -5, 0, 0xdcfce7, 0x04783b, true, 0.75);
        this._addBoxWithEdges(THREE, uGroup, 96, 5.5, 24, 0, -10, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 72, 5, 20, 0, -24, 0, 0xf1f5f9, 0x04783b, true, 0.78);
        this._addBoxWithEdges(THREE, uGroup, 14, 34, 12, 18, -24, 0, 0xd1fae5, 0x04783b, true, 0.74);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -42, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'esenler-belediye': {
        // Wide 3-level cut-and-cover civic hub (-30m)
        this._addBoxWithEdges(THREE, uGroup, 124, 28, 30, 0, -15, 0, 0xe8f5ee, 0x04783b, true, 0.52);
        this._addBoxWithEdges(THREE, uGroup, 112, 5, 26, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 102, 5, 24, 0, -19, 0, 0xf1f5f9, 0x04783b, true, 0.8);
        this._addCavern(THREE, uGroup, 136, 22, 9.5, 0, -30, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'bagcilar-ciftlik': {
        // Shallow -25m watertight cut-and-cover box
        this._addBoxWithEdges(THREE, uGroup, 116, 24, 28, 0, -12.5, 0, 0xe8f5ee, 0x04783b, true, 0.54);
        this._addBoxWithEdges(THREE, uGroup, 106, 5.5, 24, 0, -10, 0, 0xffffff, 0x04783b, true, 0.84);
        this._addCavern(THREE, uGroup, 132, 20, 9, 0, -25, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'kirazli': {
        // Shared B1 concourse (2 warm skylights) + M3 (B2 -22m) + M2 Entrance Hall on SAME B2 floor as M3 + M1B (B3 ~-28m)
        this._addBoxWithEdges(THREE, sGroup, 16, 1.6, 10, -16, 0.8, -8, 0xfef08a, 0x0e1e36, false, 0.92);
        this._addBoxWithEdges(THREE, sGroup, 16, 1.6, 10, 16, 0.8, -8, 0xfef08a, 0x0e1e36, false, 0.92);
        this._addBoxWithEdges(THREE, uGroup, 122, 5.5, 36, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.82);
        // Existing M3 Cyan Cavern at B2 (-22m)
        this._addCavern(THREE, uGroup, 126, 18, 8.5, 0, -19, -10, 0x00a9e0, 0x0e1e36);
        // Priority Same-Floor M2 Entry & Transfer Hall directly on M3's B2 level (-19m)!
        this._addBoxWithEdges(THREE, uGroup, 68, 7.5, 22, 0, -19, 14, 0xd1fae5, 0x04783b, true, 0.84);
        // Direct horizontal M3 <-> M2 bridge at B2
        this._addBoxWithEdges(THREE, uGroup, 26, 5.5, 12, 0, -19, 2, 0x059a4d, 0x0e1e36, true, 0.88);
        // Existing M1B Red Cavern directly below M3 at B3 (~28m)
        this._addCavern(THREE, uGroup, 130, 18, 8.5, 0, -29, -10, 0xc8102e, 0x0e1e36);
        // M2 Vision Platform descending right below its B2 entry hall (-27m)
        this._addCavern(THREE, uGroup, 130, 19, 9, 0, -27, 18, 0x059a4d, 0x04783b, true);
        break;
      }
      default: {
        // Hamidiye (-51m elliptical shaft) & Sular İdaresi (-54m twin shafts)
        const isTwin = st.id === 'sular-idaresi';
        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 24, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        if (isTwin) {
          this._addBoxWithEdges(THREE, uGroup, 16, Math.abs(d) - 10, 14, -22, d * 0.5, 0, 0xd1fae5, 0x04783b, true, 0.74);
          this._addBoxWithEdges(THREE, uGroup, 16, Math.abs(d) - 10, 14, 22, d * 0.5, 0, 0xd1fae5, 0x04783b, true, 0.74);
        } else {
          const shaftGeo = new THREE.CylinderGeometry(11, 11, Math.abs(d) - 10, 18);
          const shaftMat = this._registerUndergroundMat(
            new THREE.MeshStandardMaterial({ color: 0xd1fae5, roughness: 0.4 }),
            0.74
          );
          const shaft = new THREE.Mesh(shaftGeo, shaftMat);
          shaft.scale.set(1.6, 1, 0.9);
          shaft.position.set(0, d * 0.5, 0);
          uGroup.add(shaft);
        }
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, d, 0, 0x059a4d, 0x04783b, isVision || true);
        break;
      }
    }
  }

  _buildReal3DExits(THREE, st, stPos, undergroundScene, surfaceScene, llToLocal) {
    const exits = STATION_EXITS[st.id] || [];
    exits.forEach((ex) => {
      const exPos = llToLocal(ex.lat, ex.lon, 0);
      const dx = stPos.x - exPos.x;
      const dz = stPos.z - exPos.z;
      const horizDist = Math.hypot(dx, dz);
      const rotY = horizDist > 1 ? Math.atan2(-dz, dx) : 0;

      // Surface entrance structure at exact GPS coordinate
      const exSurfGroup = new THREE.Group();
      exSurfGroup.position.set(exPos.x, 0, exPos.z);
      exSurfGroup.rotation.y = rotY;

      if (ex.kind === 'indoor-avm') {
        // Vialand Exit 1: Indoor AVM mall portal pavilion (warm amber + M2 green fascia)
        this._addBoxWithEdges(THREE, exSurfGroup, 14, 5.2, 10, 0, 2.6, 0, 0xfef3c7, 0x92400e, false, 0.88);
        this._addBoxWithEdges(THREE, exSurfGroup, 15.5, 0.8, 11.2, 0, 5.5, 0, 0x059a4d, 0x0e1e36, false, 1);
      } else if (ex.badgeOnly && ex.badges.includes('T4')) {
        // Bosna Exit 2: Direct T4 median tram transfer portal
        this._addBoxWithEdges(THREE, exSurfGroup, 12, 3.8, 8, 0, 1.9, 0, 0xf47920, 0x0e1e36, false, 0.94);
      } else if (ex.kind === 'skybridge') {
        // Alibeyköy Exit 1: Elevated T5 skybridge landing tower
        this._addBoxWithEdges(THREE, exSurfGroup, 9, 13, 7, 0, 6.5, 0, 0x04783b, 0x0e1e36, false, 0.92);
      } else {
        const curbH = ex.kind === 'flood-curb' ? 1.3 : (ex.kind === 'below-valley' ? 1.1 : 0);
        this._addHeadhouse(THREE, exSurfGroup, 0, 0, curbH, true);
      }
      surfaceScene.add(exSurfGroup);

      // Subsurface walkway / inclined adit tunnel linking real exit GPS to station concourse/cavern
      if (st.structure === 'viaduct') {
        // Elevated walkway bridge from Atlas exits up to +17 m viaduct deck
        const bridgeCurve = new THREE.LineCurve3(
          new THREE.Vector3(exPos.x, 4, exPos.z),
          new THREE.Vector3(stPos.x, 18.5, stPos.z)
        );
        const bridgeGeo = new THREE.TubeGeometry(bridgeCurve, 6, 2.4, 6, false);
        const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x04783b, roughness: 0.45 });
        surfaceScene.add(new THREE.Mesh(bridgeGeo, bridgeMat));
      } else if (horizDist > 6) {
        let targetY = -9;
        let tubeColor = 0x6ee7b7;
        let tubeRadius = 2.7;
        if (ex.kind === 'below-valley') {
          targetY = -65;
          tubeColor = 0x34d399;
          tubeRadius = 3.8;
        } else if (ex.kind === 'elevation-diff') {
          targetY = -22;
          tubeColor = 0x6ee7b7;
          tubeRadius = 3.2;
        } else if (st.id === 'kirazli') {
          targetY = -18;
        }
        const aditCurve = new THREE.LineCurve3(
          new THREE.Vector3(exPos.x, -4, exPos.z),
          new THREE.Vector3(stPos.x, targetY, stPos.z)
        );
        const aditGeo = new THREE.TubeGeometry(aditCurve, 8, tubeRadius, 6, false);
        const aditMat = this._registerUndergroundMat(
          new THREE.MeshStandardMaterial({ color: tubeColor, roughness: 0.4 }),
          0.78
        );
        undergroundScene.add(new THREE.Mesh(aditGeo, aditMat));
      }
    });
  }

  _addStationMarkers() {
    this.stations.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `map3d-pin ${st.structure === 'viaduct' ? 'map3d-pin--viaduct' : ''} ${st.status === 'vision' ? 'map3d-pin--vision' : ''}`;
      const depthStr = st.depthM > 0 ? `+${st.depthM} m` : `${st.depthM} m`;
      btn.innerHTML = `<span class="map3d-pin-seq">${st.seq}</span><span class="map3d-pin-name">${st.name}</span><span class="map3d-pin-depth">${depthStr}</span>`;
      btn.setAttribute('aria-label', `${st.name} (${depthStr})`);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelectStation(st.id);
      });

      const marker = new this.maplibregl.Marker({ element: btn, anchor: 'bottom', offset: [0, -8] })
        .setLngLat([st.lon, st.lat])
        .addTo(this.map);

      this.markers.set(st.id, { marker, btn });
    });
  }

  _clear3DExitMarkers() {
    this.exitMarkers.forEach(({ marker }) => marker.remove());
    this.exitMarkers = [];
  }

  _render3DExitMarkers(stationId) {
    this._clear3DExitMarkers();
    if (!this.isReady || !stationId) return;
    const stState = this.getState();
    if (!stState.showExits) return;
    const exits = STATION_EXITS[stationId] || [];
    exits.forEach((ex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map3d-exit-pin';
      const titleText = ex.places.length ? ex.places[0] : (ex.badges[0] || `Çıkış ${ex.num}`);
      btn.innerHTML = `<span class="map3d-exit-num">${ex.num}</span><span class="map3d-exit-label">${titleText}</span>`;
      btn.title = `${ex.num}: ${ex.places.join(', ') || ex.badges.join(', ')}`;
      btn.setAttribute('aria-label', `${ex.num}: ${titleText}`);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.flyToExit(ex.lat, ex.lon);
      });
      const marker = new this.maplibregl.Marker({ element: btn, anchor: 'bottom', offset: [0, -6] })
        .setLngLat([ex.lon, ex.lat])
        .addTo(this.map);
      this.exitMarkers.push({ marker, btn });
    });
  }

  flyToExit(lat, lon) {
    if (!this.isReady) return;
    this.stopOrbit();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.map.flyTo({
      center: [lon, lat],
      zoom: 17.6,
      pitch: 64,
      duration: reduceMotion ? 0 : 750,
      essential: true
    });
  }

  setBasemap(basemap) {
    if (!this.isReady) return;
    this.map.setLayoutProperty('basemap-osm', 'visibility', basemap === 'osm' ? 'visible' : 'none');
    this.map.setLayoutProperty('basemap-satellite', 'visibility', basemap === 'satellite' ? 'visible' : 'none');
  }

  syncLayers() {
    if (!this.isReady) return;
    const st = this.getState();
    this.map.setLayoutProperty('context-rail-layer', 'visibility', st.showContext ? 'visible' : 'none');
    this.markers.forEach(({ btn }) => {
      btn.hidden = !st.showLabels;
    });
    this._render3DExitMarkers(this.selectedStationId);
  }

  setXrayEnabled(enabled) {
    this.xrayEnabled = enabled;
    if (this.isReady) this.map.triggerRepaint();
  }

  toggleOrbit() {
    if (this.orbitActive) {
      this.stopOrbit();
      return false;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !this.isReady) return false;
    this.orbitActive = true;
    const step = () => {
      if (!this.orbitActive || !this.map) return;
      this.map.rotateTo((this.map.getBearing() + 0.18) % 360, { duration: 0 });
      this.orbitRaf = requestAnimationFrame(step);
    };
    this.orbitRaf = requestAnimationFrame(step);
    return true;
  }

  stopOrbit() {
    this.orbitActive = false;
    if (this.orbitRaf) {
      cancelAnimationFrame(this.orbitRaf);
      this.orbitRaf = null;
    }
    const btn = document.getElementById('btn-3d-orbit');
    if (btn) btn.setAttribute('aria-pressed', 'false');
  }

  selectStation(stationId, fly = true) {
    this.selectedStationId = stationId;
    this.highlightRings.forEach((mesh, id) => {
      mesh.visible = id === stationId;
    });
    this.markers.forEach(({ btn }, id) => {
      btn.classList.toggle('is-selected', id === stationId);
    });
    this._updatePinDensity();
    this._render3DExitMarkers(stationId);
    if (!this.isReady) return;
    this.map.triggerRepaint();

    if (fly && stationId) {
      const st = this.stations.find((s) => s.id === stationId);
      if (!st) return;
      this.stopOrbit();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const bearing = this.stationBearingsDeg.get(stationId) ?? -22;
      this.map.flyTo({
        center: [st.lon, st.lat],
        zoom: 16.4,
        pitch: 60,
        bearing,
        duration: reduceMotion ? 0 : 950,
        essential: true
      });
    }
  }

  fitCorridor() {
    if (!this.isReady) return;
    this.stopOrbit();
    this._clear3DExitMarkers();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bounds = new this.maplibregl.LngLatBounds();
    this.stations.forEach((s) => bounds.extend([s.lon, s.lat]));
    const isDesktop = window.innerWidth > 960;
    this.map.fitBounds(bounds, {
      padding: isDesktop ? { top: 60, bottom: 70, left: 320, right: 370 } : { top: 50, bottom: 70, left: 28, right: 28 },
      pitch: 54,
      bearing: -16,
      duration: reduceMotion ? 0 : 850
    });
  }

  resize() {
    if (this.map) {
      this.map.resize();
      this.map.triggerRepaint();
    }
  }
}
