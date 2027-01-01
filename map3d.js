/* Interactive 3D WebGL Corridor & Station Visualizer
 * Lazy-loads MapLibre GL JS + Three.js on first switch to 3D mode (R-40).
 * Renders true geo-positioned 3D surface architecture (O-2-sandwiched Cendere
 * straddle-bent viaduct, flanking O-2 context bridges, station canopies, passive
 * skybridge, street headhouses) and translucent X-ray underground structures
 * (shafts, concourses, line-colored caverns, sequential-depth TBM tubes).
 */

import { STATION_EXITS } from './data/exits.js';

const MAPLIBRE_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
const MAPLIBRE_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
const THREE_ESM = 'https://unpkg.com/three@0.164.1/build/three.module.js';

const ORIGIN_LNG = 28.915;
const ORIGIN_LAT = 41.072;
const ATLAS_DECK_Y = 18;

let enginePromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (window.maplibregl) {
      resolve(window.maplibregl);
      return;
    }
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.maplibregl), { once: true });
      existing.addEventListener('error', () => reject(new Error('MapLibre script failed')), { once: true });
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
  })().catch((err) => {
    enginePromise = null;
    throw err;
  });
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

function computeTrackTangentAt(lat, lon, trackCoords, llToLocal) {
  if (!trackCoords || trackCoords.length < 2) {
    return { rotY: 0, nearestPos: llToLocal(lat, lon, 0) };
  }
  const target = llToLocal(lat, lon, 0);
  let bestIdx = 0;
  let bestDistSq = Infinity;
  for (let i = 0; i < trackCoords.length; i++) {
    const p = llToLocal(trackCoords[i][0], trackCoords[i][1], 0);
    const dSq = (p.x - target.x) ** 2 + (p.z - target.z) ** 2;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestIdx = i;
    }
  }
  const p0 = trackCoords[Math.max(0, bestIdx - 1)];
  const p1 = trackCoords[Math.min(trackCoords.length - 1, bestIdx + 1)];
  const a = llToLocal(p0[0], p0[1], 0);
  const b = llToLocal(p1[0], p1[1], 0);
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const nearestPos = llToLocal(trackCoords[bestIdx][0], trackCoords[bestIdx][1], 0);
  if (Math.hypot(dx, dz) < 0.1) return { rotY: 0, nearestPos };
  return { rotY: Math.atan2(-dz, dx), nearestPos };
}

function computeStationTangentRad(st, geometry, llToLocal) {
  const allTracks = [
    ...(geometry.tracks.m2BranchExisting || []),
    ...(geometry.tracks.m2ExtFull || []),
    ...(geometry.tracks.m2VisionExt || [])
  ];
  return computeTrackTangentAt(st.lat, st.lon, allTracks, llToLocal).rotY;
}

function trimTrackAtCoord(coords, endLat, endLon, llToLocal) {
  if (!coords || coords.length < 2) return coords || [];
  const target = llToLocal(endLat, endLon, 0);
  let bestIdx = coords.length - 1;
  let bestDistSq = Infinity;
  for (let i = 0; i < coords.length; i++) {
    const p = llToLocal(coords[i][0], coords[i][1], 0);
    const dSq = (p.x - target.x) ** 2 + (p.z - target.z) ** 2;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestIdx = i;
    }
  }
  const sliced = coords.slice(0, Math.max(2, bestIdx + 1));
  sliced[sliced.length - 1] = [endLat, endLon];
  return sliced;
}

function buildArclengthDepths(coords, llToLocal, anchorPoints) {
  const locals = coords.map(([lat, lon]) => llToLocal(lat, lon, 0));
  const cumLen = [0];
  for (let i = 1; i < locals.length; i++) {
    cumLen.push(cumLen[i - 1] + Math.hypot(locals[i].x - locals[i - 1].x, locals[i].z - locals[i - 1].z));
  }
  const totalLen = cumLen[cumLen.length - 1] || 1;

  // Map each anchor point to its nearest cumulative arclength along the polyline
  const anchors = anchorPoints
    .map((ap) => {
      if (typeof ap.s === 'number') return { s: ap.s, y: ap.y };
      const target = llToLocal(ap.lat, ap.lon, 0);
      let bestI = 0;
      let bestD = Infinity;
      for (let i = 0; i < locals.length; i++) {
        const d = Math.hypot(locals[i].x - target.x, locals[i].z - target.z);
        if (d < bestD) {
          bestD = d;
          bestI = i;
        }
      }
      return { s: cumLen[bestI], y: ap.y };
    })
    .sort((a, b) => a.s - b.s);

  return locals.map((pt, i) => {
    const s = cumLen[i];
    if (!anchors.length) return -25;
    if (s <= anchors[0].s) return anchors[0].y;
    if (s >= anchors[anchors.length - 1].s) return anchors[anchors.length - 1].y;
    for (let k = 0; k < anchors.length - 1; k++) {
      const a0 = anchors[k];
      const a1 = anchors[k + 1];
      if (s >= a0.s && s <= a1.s) {
        const span = Math.max(1e-3, a1.s - a0.s);
        const t = (s - a0.s) / span;
        return a0.y + (a1.y - a0.y) * t;
      }
    }
    return anchors[anchors.length - 1].y;
  });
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
  constructor({ container, geometry, stations, onSelectStation, onOrbitChange, getLang, getState }) {
    this.container = container;
    this.geometry = geometry;
    this.stations = stations;
    this.onSelectStation = onSelectStation;
    this.onOrbitChange = onOrbitChange;
    this.getLang = getLang;
    this.getState = getState;

    this.map = null;
    this.THREE = null;
    this.maplibregl = null;
    this.markers = new Map();
    this.exitMarkers = [];
    this.stationGroups = new Map();
    this.highlightRings = new Map();
    this.viaductMeshes = [];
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
      if (this.map.isStyleLoaded()) {
        resolve();
        return;
      }
      const timer = setTimeout(() => resolve(), 6000);
      const done = () => {
        clearTimeout(timer);
        resolve();
      };
      this.map.once('load', done);
      this.map.once('style.load', done);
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
    this.isReady = true;
    this.syncLayers();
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
    this.viaductMeshes = [];

    const addLights = (scene) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.86));
      const dir1 = new THREE.DirectionalLight(0xffffff, 0.78);
      dir1.position.set(140, 260, 120);
      scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0xdbeafe, 0.42);
      dir2.position.set(-160, 120, -140);
      scene.add(dir2);
    };
    addLights(undergroundScene);
    addLights(surfaceScene);

    // Build 3D corridor tunnels & O-2-sandwiched Cendere straddle-bent viaduct
    this._buildCorridorTubesAndViaduct(THREE, llToLocal, undergroundScene, surfaceScene);

    // Build all 14 bespoke 3D station structures
    this.stations.forEach((st) => {
      const pos = llToLocal(st.lat, st.lon, 0);
      const rotY = computeStationTangentRad(st, this.geometry, llToLocal);
      // Correct MapLibre bearing from Three.js Y-up rotY: compass azimuth = 90 - rotY_deg, angled 38 deg off axis
      const bearingDeg = (90 - (rotY * 180) / Math.PI + 38 + 720) % 360;
      this.stationBearingsDeg.set(st.id, bearingDeg);

      const uGroup = new THREE.Group();
      uGroup.position.set(pos.x, 0, pos.z);
      uGroup.rotation.y = rotY;

      const sGroup = new THREE.Group();
      sGroup.position.set(pos.x, 0, pos.z);
      sGroup.rotation.y = rotY;

      this._buildStation3D(THREE, st, pos, rotY, uGroup, sGroup, undergroundScene, surfaceScene, llToLocal);
      this._buildReal3DExits(THREE, st, pos, rotY, undergroundScene, surfaceScene, llToLocal);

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

        // Pass 2: Above-ground structures (viaduct, O-2 context bridges, canopies, skybridge, headhouses)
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

  _addBoxWithEdges(THREE, parent, w, h, d, x, y, z, color, edgeColor, isUnderground = false, opacity = 0.9, opts = {}) {
    const geom = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.45,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1
    });
    if (isUnderground) {
      this._registerUndergroundMat(mat, opacity);
    } else if (opacity < 1) {
      mat.transparent = true;
      mat.opacity = opacity;
    }
    if (opts.depthWrite === false) {
      mat.depthWrite = false;
    }
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(x, y, z);
    if (typeof opts.renderOrder === 'number') mesh.renderOrder = opts.renderOrder;
    parent.add(mesh);

    if (edgeColor !== null) {
      const edges = new THREE.EdgesGeometry(geom);
      const lineMat = new THREE.LineBasicMaterial({ color: edgeColor });
      if (isUnderground) this._registerUndergroundMat(lineMat, Math.min(1, opacity + 0.08));
      else if (opacity < 1) {
        lineMat.transparent = true;
        lineMat.opacity = Math.min(1, opacity + 0.18);
      }
      const wire = new THREE.LineSegments(edges, lineMat);
      wire.position.set(x, y, z);
      if (typeof opts.renderOrder === 'number') wire.renderOrder = opts.renderOrder + 1;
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
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.4,
        metalness: 0.12,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1
      }),
      dashed ? 0.76 : 0.86
    );
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.scale.set(1, (height * 0.42) / (width * 0.5), 1);
    roof.position.set(x, y + height * 0.36, z);
    parent.add(roof);
  }

  _addClampedShaft(THREE, parent, w, d, x, z, yTop, yBottom, color, edgeColor = 0x04783b, opacity = 0.74) {
    const h = yTop - yBottom;
    if (h <= 0.5) return null;
    return this._addBoxWithEdges(THREE, parent, w, h, d, x, (yTop + yBottom) * 0.5, z, color, edgeColor, true, opacity);
  }

  _addHeadhouse(THREE, parent, x, z, curbH = 0, labelGreen = true) {
    // Grounded Metro İstanbul glass-and-navy entrance pavilion with flush-stacked layers
    if (curbH > 0) {
      this._addBoxWithEdges(THREE, parent, 18.5, curbH, 12.5, x, curbH * 0.5, z, 0x0e1e36, 0x334155, false, 1);
    }
    const baseY = curbH;
    // Glass enclosure flush on baseY (4.0 m tall -> baseY .. baseY + 4.0)
    this._addBoxWithEdges(THREE, parent, 13.6, 4.0, 8.2, x, baseY + 2.0, z, 0xdbeafe, 0x0e1e36, false, 0.78);
    // Navy cantilevered canopy flush on glass roof (0.8 m tall -> baseY + 4.0 .. baseY + 4.8)
    this._addBoxWithEdges(THREE, parent, 16.0, 0.8, 10.2, x, baseY + 4.4, z, 0x0e1e36, 0x1e293b, false, 1);
    if (labelGreen) {
      // M2 green fascia strip flush on canopy (0.55 m tall -> baseY + 4.8 .. baseY + 5.35)
      this._addBoxWithEdges(THREE, parent, 16.4, 0.55, 10.6, x, baseY + 5.075, z, 0x059a4d, null, false, 1);
      // M2 entrance totem pylon anchored inside curb footprint (x = +7.8)
      this._addBoxWithEdges(THREE, parent, 1.3, 6.6, 1.3, x + 7.8, baseY + 3.3, z, 0x0e1e36, null, false, 1);
      this._addBoxWithEdges(THREE, parent, 1.9, 1.9, 1.9, x + 7.8, baseY + 7.55, z, 0x04783b, null, false, 1);
    }
  }

  _buildCorridorTubesAndViaduct(THREE, llToLocal, undergroundScene, surfaceScene) {
    const g = this.geometry.tracks;
    const byId = new Map(this.stations.map((s) => [s.id, s]));

    const buildSubsurfaceTube = (coords, color, dashed, anchorSpecs) => {
      if (!coords || coords.length < 2) return;
      const depths = buildArclengthDepths(coords, llToLocal, anchorSpecs);
      const pts = coords.map(([lat, lon], idx) => llToLocal(lat, lon, depths[idx]));
      const curve = new THREE.CatmullRomCurve3(pts);
      const segs = Math.max(24, coords.length * 2);

      if (!dashed) {
        const geo = new THREE.TubeGeometry(curve, segs, 3.4, 8, false);
        const mat = this._registerUndergroundMat(
          new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15 }),
          0.74
        );
        undergroundScene.add(new THREE.Mesh(geo, mat));
      } else {
        // Shared material across all dashed 3D tunnel segments for Vision Extension
        const sharedDashMat = this._registerUndergroundMat(
          new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1 }),
          0.72
        );
        const totalSteps = Math.max(28, Math.floor(coords.length * 0.9));
        for (let i = 0; i < totalSteps; i += 2) {
          const t0 = i / totalSteps;
          const t1 = Math.min(1, (i + 1.15) / totalSteps);
          const subPts = [curve.getPoint(t0), curve.getPoint((t0 + t1) / 2), curve.getPoint(t1)];
          const subCurve = new THREE.CatmullRomCurve3(subPts);
          const geo = new THREE.TubeGeometry(subCurve, 4, 3.3, 7, false);
          undergroundScene.add(new THREE.Mesh(geo, sharedDashMat));
        }
      }
    };

    const stSanayi = byId.get('sanayi');
    const stSeyrantepe = byId.get('seyrantepe');
    const stHamidiye = byId.get('hamidiye');
    const stSular = byId.get('sular-idaresi');
    const stAlibeykoy = byId.get('alibeykoy-otogar');
    const stCircir = byId.get('circir');

    // Existing branch trimmed cleanly at Seyrantepe to prevent 86.5 m double-tube overlap
    const trimmedExisting = trimTrackAtCoord(g.m2BranchExisting, stSeyrantepe.lat, stSeyrantepe.lon, llToLocal);
    buildSubsurfaceTube(trimmedExisting, 0x059a4d, false, [
      { lat: stSanayi.lat, lon: stSanayi.lon, y: stSanayi.depthM },
      { lat: stSeyrantepe.lat, lon: stSeyrantepe.lon, y: stSeyrantepe.depthM }
    ]);

    // East tunnel under O-2: stays at -27 m under O-2 then rises smoothly into East Portal headwall (-1 m)
    const eastPts = g.m2ExtTunnelEast || [];
    const eastLocs = eastPts.map(([lat, lon]) => llToLocal(lat, lon, 0));
    let eastLen = 0;
    for (let i = 1; i < eastLocs.length; i++) {
      eastLen += Math.hypot(eastLocs[i].x - eastLocs[i - 1].x, eastLocs[i].z - eastLocs[i - 1].z);
    }
    buildSubsurfaceTube(eastPts, 0x059a4d, false, [
      { s: 0, y: stSeyrantepe.depthM },
      { s: Math.max(0, eastLen - 280), y: -22 },
      { s: eastLen, y: -1.0 }
    ]);

    // West tunnel: enters West Portal headwall (-1 m), descends into Hamidiye (-51 m) -> Çırçır (-62 m)
    buildSubsurfaceTube(g.m2ExtTunnelWest, 0x059a4d, false, [
      { s: 0, y: -1.0 },
      { lat: stHamidiye.lat, lon: stHamidiye.lon, y: stHamidiye.depthM },
      { lat: stSular.lat, lon: stSular.lon, y: stSular.depthM },
      { lat: stAlibeykoy.lat, lon: stAlibeykoy.lon, y: stAlibeykoy.depthM },
      { lat: stCircir.lat, lon: stCircir.lon, y: stCircir.depthM }
    ]);

    // Vision Extension sequential depths from Çırçır (-62 m) through Kirazlı (-27 m)
    const visionAnchors = ['circir', 'vialand', 'gaziosmanpasa', 'bosna-cukurcesme', 'adapark', 'esenler-belediye', 'bagcilar-ciftlik', 'kirazli']
      .map((id) => byId.get(id))
      .filter(Boolean)
      .map((s) => ({ lat: s.lat, lon: s.lon, y: s.depthM }));
    buildSubsurfaceTube(g.m2VisionExt, 0x059a4d, true, visionAnchors);

    // 315 m O-2-Sandwiched Cendere Metro Viaduct (+18 m above valley floor / +28 m rail)
    if (g.m2ExtViaduct && g.m2ExtViaduct.length > 2) {
      const viaductSurfGroup = new THREE.Group();
      const viaductUnderGroup = new THREE.Group();
      surfaceScene.add(viaductSurfGroup);
      undergroundScene.add(viaductUnderGroup);
      this.viaductMeshes.push(viaductSurfGroup, viaductUnderGroup);

      // Smooth ramp at portals (u in [0, 0.14] and [0.86, 1]) connecting cleanly to portal headwalls at y = 0..2
      const deckHeightAt = (u) => {
        if (u < 0.14) {
          const t = u / 0.14;
          const ease = t * t * (3 - 2 * t);
          return 1.5 + ease * (ATLAS_DECK_Y - 1.5);
        }
        if (u > 0.86) {
          const t = (1 - u) / 0.14;
          const ease = t * t * (3 - 2 * t);
          return 1.5 + ease * (ATLAS_DECK_Y - 1.5);
        }
        return ATLAS_DECK_Y;
      };

      const epLocal = llToLocal(g.m2ExtViaduct[0][0], g.m2ExtViaduct[0][1], 0);
      const wpLocal = llToLocal(
        g.m2ExtViaduct[g.m2ExtViaduct.length - 1][0],
        g.m2ExtViaduct[g.m2ExtViaduct.length - 1][1],
        0
      );
      const spanDx = wpLocal.x - epLocal.x;
      const spanDz = wpLocal.z - epLocal.z;
      const spanLen = Math.hypot(spanDx, spanDz) || 315;
      const tx = spanDx / spanLen;
      const tz = spanDz / spanLen;
      const viaductRotY = Math.atan2(-tz, tx);
      // Unit normal pointing North (-Z in Three.js world space)
      const northX = -tz;
      const northZ = tx;

      const vPts = g.m2ExtViaduct.map(([lat, lon], idx) => {
        const u = idx / (g.m2ExtViaduct.length - 1);
        return llToLocal(lat, lon, deckHeightAt(u) - 1.3);
      });
      const vCurve = new THREE.CatmullRomCurve3(vPts);

      // Concrete box girder deck (centered slightly below ATLAS_DECK_Y so top aligns cleanly at +18 m)
      const deckGeo = new THREE.TubeGeometry(vCurve, 44, 3.8, 6, false);
      const deckMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.55, metalness: 0.15 });
      viaductSurfGroup.add(new THREE.Mesh(deckGeo, deckMat));

      // M2 green rail trackbed strip running along deck top
      const railPts = g.m2ExtViaduct.map(([lat, lon], idx) => {
        const u = idx / (g.m2ExtViaduct.length - 1);
        return llToLocal(lat, lon, deckHeightAt(u) + 0.6);
      });
      const railCurve = new THREE.CatmullRomCurve3(railPts);
      const railGeo = new THREE.TubeGeometry(railCurve, 44, 1.8, 6, false);
      const railMat = new THREE.MeshStandardMaterial({ color: 0x059a4d, roughness: 0.4 });
      viaductSurfGroup.add(new THREE.Mesh(railGeo, railMat));

      // Concrete portal headwalls anchoring both East & West tunnel-to-viaduct transitions
      [
        { pt: epLocal, u: 0 },
        { pt: wpLocal, u: 1 }
      ].forEach(({ pt }) => {
        const pGroup = new THREE.Group();
        pGroup.position.set(pt.x, 0, pt.z);
        pGroup.rotation.y = viaductRotY;
        this._addBoxWithEdges(THREE, pGroup, 12, 8.5, 16, 0, 4.25, 0, 0x334155, 0x0e1e36, false, 0.96);
        this._addBoxWithEdges(THREE, pGroup, 12.6, 1.1, 16.6, 0, 9.05, 0, 0x059a4d, null, false, 1);
        viaductSurfGroup.add(pGroup);
      });

      // Straddle-bent portal piers (outer legs +/-13.5 m straddling Cendere Cd. & stream, heavy transverse bent cap)
      const pierLegOffset = 13.5;
      [0.2, 0.34, 0.66, 0.8].forEach((u) => {
        const cx = epLocal.x + spanDx * u;
        const cz = epLocal.z + spanDz * u;
        const deckY = deckHeightAt(u);
        const capCenterY = deckY - 3.6;
        const capH = 2.6;
        const legTopY = capCenterY - capH * 0.5;

        const bentGroup = new THREE.Group();
        bentGroup.position.set(cx, 0, cz);
        bentGroup.rotation.y = viaductRotY;

        // Twin outer legs straddling the roadway / valley clearance zone
        this._addBoxWithEdges(THREE, bentGroup, 3.0, legTopY, 3.0, 0, legTopY * 0.5, -pierLegOffset, 0x94a3b8, 0x475569, false, 1);
        this._addBoxWithEdges(THREE, bentGroup, 3.0, legTopY, 3.0, 0, legTopY * 0.5, pierLegOffset, 0x94a3b8, 0x475569, false, 1);
        // Heavy transverse straddle-bent cap beam spanning across both outer legs
        this._addBoxWithEdges(THREE, bentGroup, 3.4, capH, pierLegOffset * 2 + 4.4, 0, capCenterY, 0, 0x64748b, 0x334155, false, 1);
        // Central elastomeric bearing plinth under box girder
        this._addBoxWithEdges(THREE, bentGroup, 3.8, 1.4, 9.2, 0, capCenterY + capH * 0.5 + 0.7, 0, 0x475569, null, false, 1);
        viaductSurfGroup.add(bentGroup);

        // Underground bored-pile foundations directly beneath both outer straddle-bent legs
        const pileGroup = new THREE.Group();
        pileGroup.position.set(cx, 0, cz);
        pileGroup.rotation.y = viaductRotY;
        this._addBoxWithEdges(THREE, pileGroup, 5.4, 14, 5.4, 0, -7, -pierLegOffset, 0x94a3b8, 0x475569, true, 0.74);
        this._addBoxWithEdges(THREE, pileGroup, 5.4, 14, 5.4, 0, -7, pierLegOffset, 0x94a3b8, 0x475569, true, 0.74);
        viaductUnderGroup.add(pileGroup);
      });

      // Flanking translucent O-2 (İstanbul Çevre Yolu) context highway bridges above and on both sides of M2
      const midX = (epLocal.x + wpLocal.x) * 0.5;
      const midZ = (epLocal.z + wpLocal.z) * 0.5;
      const contextBridgeLen = spanLen + 70;
      const o2Specs = [
        { lateralNorthM: 25, deckY: 24.5, width: 13 },  // North O-2 bridge / collector viaduct
        { lateralNorthM: -25, deckY: 25.5, width: 15 }  // South O-2 main highway bridge
      ];
      o2Specs.forEach(({ lateralNorthM, deckY, width }) => {
        const bGroup = new THREE.Group();
        bGroup.position.set(midX + northX * lateralNorthM, 0, midZ + northZ * lateralNorthM);
        bGroup.rotation.y = viaductRotY;

        // Translucent slate highway deck slab so M2 sandwiched viaduct stays clearly legible underneath
        this._addBoxWithEdges(
          THREE,
          bGroup,
          contextBridgeLen,
          2.2,
          width,
          0,
          deckY,
          0,
          0x64748b,
          0x334155,
          false,
          0.34,
          { depthWrite: false, renderOrder: 3 }
        );
        // Subtle bridge piers for O-2 context
        [-130, -52, 52, 130].forEach((px) => {
          const pierH = deckY - 1.1;
          this._addBoxWithEdges(
            THREE,
            bGroup,
            2.4,
            pierH,
            width * 0.55,
            px,
            pierH * 0.5,
            0,
            0x94a3b8,
            null,
            false,
            0.28,
            { depthWrite: false, renderOrder: 2 }
          );
        });
        viaductSurfGroup.add(bGroup);
      });
    }
  }

  _buildStation3D(THREE, st, stPos, stRotY, uGroup, sGroup, undergroundScene, surfaceScene, llToLocal) {
    const isVision = st.status === 'vision';
    const d = st.depthM;

    // Subtle ground cut-frame around underground stations (depthWrite: false so caverns underneath are never occluded)
    if (st.structure !== 'viaduct') {
      const cutMat = this._registerUndergroundMat(
        new THREE.MeshBasicMaterial({ color: 0x0e1e36, side: THREE.DoubleSide, depthWrite: false }),
        0.16
      );
      const cutFrame = new THREE.Mesh(new THREE.PlaneGeometry(148, 48), cutMat);
      cutFrame.rotation.x = -Math.PI / 2;
      cutFrame.position.y = -0.35;
      cutFrame.renderOrder = 1;
      uGroup.add(cutFrame);
    }

    // Selection beacon ring on surface (sized outside Adapark's sunken park rim)
    const ringInner = st.id === 'adapark' ? 35 : 24;
    const ringOuter = st.id === 'adapark' ? 40 : 29;
    const ringGeo = new THREE.RingGeometry(ringInner, ringOuter, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x059a4d, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.55;
    ringMesh.visible = false;
    sGroup.add(ringMesh);
    this.highlightRings.set(st.id, ringMesh);

    switch (st.id) {
      case 'sanayi': {
        // Twin parallel NATM caverns (Mainline + Branch) + B1/B2 concourses with cleanly clamped shafts
        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 28, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 86, 4.5, 34, 0, -18, 0, 0xf1f5f9, 0x0e1e36, true, 0.8);
        this._addCavern(THREE, uGroup, 134, 18, 9, 0, -28, -11, 0x059a4d, 0x0e1e36);
        this._addCavern(THREE, uGroup, 128, 13, 8.5, 0, -28, 13, 0x04783b, 0x0e1e36);
        // Vertical transfer cores strictly clamped between B1 bottom (-11.75) and cavern crown (-23.8)
        this._addClampedShaft(THREE, uGroup, 10, 8, -26, 0, -11.75, -23.8, 0x334155, 0x0e1e36, 0.65);
        this._addClampedShaft(THREE, uGroup, 10, 8, 26, 0, -11.75, -23.8, 0x334155, 0x0e1e36, 0.65);
        break;
      }
      case 'seyrantepe': {
        // 5-level B1-B5 stack + B3 M2 cavern + world-positioned F3 funicular terminus (NORTH) & B5 underpass
        this._addBoxWithEdges(THREE, uGroup, 76, 5, 22, 0, -10, 0, 0xffffff, 0x0e1e36, true, 0.82);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -27, 0, 0x059a4d, 0x0e1e36);
        this._addBoxWithEdges(THREE, uGroup, 72, 6, 22, 0, -40, 0, 0xfef3c7, 0x92400e, true, 0.85);
        this._addClampedShaft(THREE, uGroup, 14, 12, -26, 0, -12.5, -37, 0x334155, 0x0e1e36, 0.62);

        // Place elevated F3 Seyrantepe terminus at its true northern world coordinate (tracks.f3[0])
        const f3Track = this.geometry.tracks.f3;
        if (f3Track && f3Track.length > 1) {
          const [f3Lat, f3Lon] = f3Track[0];
          const f3Pos = llToLocal(f3Lat, f3Lon, 0);
          const { rotY: f3RotY } = computeTrackTangentAt(f3Lat, f3Lon, f3Track, llToLocal);

          const f3SurfGroup = new THREE.Group();
          f3SurfGroup.position.set(f3Pos.x, 0, f3Pos.z);
          f3SurfGroup.rotation.y = f3RotY;
          // Elevated F3 terminus box (y = 8.5..15.5) on grounded concrete piers (y = 0..8.5)
          this._addBoxWithEdges(THREE, f3SurfGroup, 42, 7, 14, 0, 12, 0, 0x7a745a, 0x0e1e36, false, 0.94);
          this._addBoxWithEdges(THREE, f3SurfGroup, 4, 8.5, 4, -14, 4.25, 0, 0x64748b, null, false, 1);
          this._addBoxWithEdges(THREE, f3SurfGroup, 4, 8.5, 4, 14, 4.25, 0, 0x64748b, null, false, 1);
          surfaceScene.add(f3SurfGroup);

          // Vertical F3 transfer lift core from B5 (-40 m) up to F3 station base (0 m)
          this._addClampedShaft(THREE, undergroundScene, 12, 12, f3Pos.x, f3Pos.z, 0, -40, 0x7a745a, 0x0e1e36, 0.72);

          // B5 deep stadium/F3 underpass tunnel connecting Seyrantepe B5 hall to F3 shaft at -40 m
          const b5Curve = new THREE.LineCurve3(
            new THREE.Vector3(stPos.x, -40, stPos.z),
            new THREE.Vector3(f3Pos.x, -40, f3Pos.z)
          );
          const b5Geo = new THREE.TubeGeometry(b5Curve, 10, 4.0, 8, false);
          const b5Mat = this._registerUndergroundMat(
            new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.45 }),
            0.84
          );
          undergroundScene.add(new THREE.Mesh(b5Geo, b5Mat));
        }
        break;
      }
      case 'atlas-vadi': {
        // Arched glass-and-steel station platform cleanly stacked ON TOP of the +18 m O-2-sandwiched viaduct
        const stationDeckGroup = new THREE.Group();
        // Platform slab flush on viaduct top (y = 18.0 .. 20.0)
        this._addBoxWithEdges(THREE, stationDeckGroup, 128, 2.0, 20, 0, ATLAS_DECK_Y + 1.0, 0, 0xfef3c7, 0x92400e, false, 1);
        // M2 green fascia strip flush on platform edge (y = 20.0 .. 20.9)
        this._addBoxWithEdges(THREE, stationDeckGroup, 128, 0.9, 20.8, 0, ATLAS_DECK_Y + 2.45, 0, 0x059a4d, null, false, 1);
        // Arched translucent glass-steel canopy seated at y = 20.9 (clear of +24.5 m flanking O-2 bridges laterally)
        const roofGeo = new THREE.CylinderGeometry(10.0, 10.0, 124, 16, 1, false, 0, Math.PI);
        roofGeo.rotateZ(Math.PI / 2);
        const roofMat = new THREE.MeshStandardMaterial({
          color: 0xd1fae5,
          roughness: 0.25,
          metalness: 0.15,
          transparent: true,
          opacity: 0.82
        });
        const canopy = new THREE.Mesh(roofGeo, roofMat);
        canopy.scale.set(1, 0.56, 1);
        canopy.position.set(0, ATLAS_DECK_Y + 2.9, 0);
        stationDeckGroup.add(canopy);
        sGroup.add(stationDeckGroup);
        this.viaductMeshes.push(stationDeckGroup);
        break;
      }
      case 'alibeykoy-otogar': {
        // East-hill watertight diaphragm box (depthWrite: false) + M2 cavern centered on track (z = 0)
        this._addBoxWithEdges(
          THREE,
          uGroup,
          88,
          24,
          26,
          0,
          -12,
          0,
          0xe8f5ee,
          0x04783b,
          true,
          0.38,
          { depthWrite: false, renderOrder: 2 }
        );
        this._addBoxWithEdges(THREE, uGroup, 80, 5.2, 22, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addCavern(THREE, uGroup, 130, 20, 9.5, 0, -29, 0, 0x059a4d, 0x04783b, true);
        // Deep underground flood-retention sump offset cleanly beside cavern
        this._addBoxWithEdges(THREE, uGroup, 20, 7, 14, -24, -34, -18, 0x1d4ed8, 0x0e1e36, true, 0.78);

        // World-positioned T5 tram shelter + flood-risk zone + passive +14 m skybridge from Exit 1 (WEST) to East Hill
        const exits = STATION_EXITS['alibeykoy-otogar'] || [];
        const exT5 = exits.find((e) => e.kind === 'skybridge');
        const exHill = exits.find((e) => e.num === 2) || { lat: st.lat, lon: st.lon };
        if (exT5) {
          const t5Pos = llToLocal(exT5.lat, exT5.lon, 0);
          const hillPos = llToLocal(exHill.lat, exHill.lon, 0);
          const { rotY: t5RotY } = computeTrackTangentAt(exT5.lat, exT5.lon, this.geometry.tracks.t5, llToLocal);

          const t5Group = new THREE.Group();
          t5Group.position.set(t5Pos.x, 0, t5Pos.z);
          t5Group.rotation.y = t5RotY;
          // Grounded T5 at-grade tram shelter (y = 0..4.2)
          this._addBoxWithEdges(THREE, t5Group, 68, 4.2, 11, 0, 2.1, -10, 0x7b72b2, 0x0e1e36, false, 0.94);
          // Translucent blue Alibeyköy Stream flood-risk plane on the west valley floor
          const floodPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(108, 42),
            new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
          );
          floodPlane.rotation.x = -Math.PI / 2;
          floodPlane.position.set(0, 0.35, -8);
          floodPlane.renderOrder = 1;
          t5Group.add(floodPlane);
          surfaceScene.add(t5Group);

          // East-hill passive skybridge receiving tower anchored cleanly at East Hill exit
          this._addBoxWithEdges(THREE, surfaceScene, 10, 14.5, 8, hillPos.x, 7.25, hillPos.z, 0x04783b, 0x0e1e36, false, 0.9);

          // Passive elevated green pedestrian skybridge strictly ABOVE ground (+14 m) across the flood plain
          const skyDx = hillPos.x - t5Pos.x;
          const skyDz = hillPos.z - t5Pos.z;
          const skyLen = Math.hypot(skyDx, skyDz);
          if (skyLen > 4) {
            const skyRotY = Math.atan2(-skyDz, skyDx);
            const skyGroup = new THREE.Group();
            skyGroup.position.set((t5Pos.x + hillPos.x) * 0.5, 14, (t5Pos.z + hillPos.z) * 0.5);
            skyGroup.rotation.y = skyRotY;
            this._addBoxWithEdges(THREE, skyGroup, skyLen, 3.2, 7.6, 0, 0, 0, 0x059a4d, 0x0e1e36, false, 0.94);
            // Mid-span pier supporting the skybridge clear of the stream center
            this._addBoxWithEdges(THREE, skyGroup, 3.2, 12.4, 3.6, skyLen * 0.18, -7.8, 0, 0x64748b, null, false, 1);
            surfaceScene.add(skyGroup);
          }
        }
        break;
      }
      case 'circir': {
        // Shared M7 & M2 B1 concourse + real-angle M7 pink cavern (-29 m) + offset M2 shaft + deep M2 cavern (-62 m)
        this._addBoxWithEdges(THREE, uGroup, 102, 5.5, 24, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.84);
        this._addCavern(THREE, uGroup, 136, 20, 9.5, 0, -62, 0, 0x059a4d, 0x04783b, true);

        // Existing M7 cavern aligned to actual tracks.m7 tangent & position in world space
        const { rotY: m7RotY, nearestPos: m7Pos } = computeTrackTangentAt(st.lat, st.lon, this.geometry.tracks.m7, llToLocal);
        const m7Group = new THREE.Group();
        m7Group.position.set(m7Pos.x, 0, m7Pos.z);
        m7Group.rotation.y = m7RotY;
        this._addCavern(THREE, m7Group, 134, 20, 9.5, 0, -29, 0, 0xf490b3, 0x9d174d);
        undergroundScene.add(m7Group);

        // M2 transfer shaft offset cleanly beside M7 cavern (+38 m along M2, +18 m lateral) and strictly clamped
        this._addClampedShaft(THREE, uGroup, 16, 14, 38, 18, -11.75, -56.5, 0xd1fae5, 0x04783b, 0.78);
        break;
      }
      case 'vialand': {
        // Deepest -71 m shaft strictly clamped between B1 bottom (-11.75) and cavern crown (-65.5)
        this._addBoxWithEdges(THREE, uGroup, 78, 5.5, 22, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addClampedShaft(THREE, uGroup, 22, 18, 0, 0, -11.75, -65.5, 0xd1fae5, 0x04783b, 0.72);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -71, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'gaziosmanpasa': {
        // District hub: grounded İETT bus terminal canopy + wide B1 concourse + twin clamped -69 m lift towers
        this._addBoxWithEdges(THREE, sGroup, 52, 4.5, 16, 0, 2.25, -18, 0xfef3c7, 0x92400e, false, 0.96);
        this._addBoxWithEdges(THREE, uGroup, 114, 6.5, 32, 0, -10, 0, 0xffffff, 0x04783b, true, 0.84);
        this._addClampedShaft(THREE, uGroup, 18, 16, -26, 0, -13.25, -63.2, 0xd1fae5, 0x04783b, 0.76);
        this._addClampedShaft(THREE, uGroup, 18, 16, 26, 0, -13.25, -63.2, 0xd1fae5, 0x04783b, 0.76);
        this._addCavern(THREE, uGroup, 140, 23, 10, 0, -69, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'bosna-cukurcesme': {
        // Single real-angle orange T4 median tram stop centered on Exit 2 + B1 underpass + clamped -43 m shaft
        const exits = STATION_EXITS['bosna-cukurcesme'] || [];
        const exT4 = exits.find((e) => e.badges && e.badges.includes('T4'));
        const t4Lat = exT4 ? exT4.lat : st.lat;
        const t4Lon = exT4 ? exT4.lon : st.lon;
        const t4Pos = llToLocal(t4Lat, t4Lon, 0);
        const { rotY: t4RotY } = computeTrackTangentAt(t4Lat, t4Lon, this.geometry.tracks.t4, llToLocal);

        const t4Group = new THREE.Group();
        t4Group.position.set(t4Pos.x, 0, t4Pos.z);
        t4Group.rotation.y = t4RotY;
        this._addBoxWithEdges(THREE, t4Group, 72, 4.2, 11, 0, 2.1, 0, 0xf47920, 0x0e1e36, false, 0.95);
        surfaceScene.add(t4Group);

        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 28, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addClampedShaft(THREE, uGroup, 18, 14, 0, 0, -11.75, -37.5, 0xd1fae5, 0x04783b, 0.74);
        this._addCavern(THREE, uGroup, 132, 20, 9.5, 0, -43, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'adapark': {
        // Grounded sunken green daylight park atrium + clamped escalator core + -42 m cavern
        this._addBoxWithEdges(THREE, sGroup, 34, 1.4, 20, -26, 0.7, 0, 0x16a34a, 0x0e1e36, false, 0.88);
        this._addBoxWithEdges(THREE, uGroup, 30, 8.5, 18, -26, -4.25, 0, 0xdcfce7, 0x04783b, true, 0.75);
        this._addBoxWithEdges(THREE, uGroup, 96, 5.5, 24, 0, -10, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 72, 5, 20, 0, -24, 0, 0xf1f5f9, 0x04783b, true, 0.78);
        this._addClampedShaft(THREE, uGroup, 14, 12, 18, 0, -12.75, -36.5, 0xd1fae5, 0x04783b, 0.74);
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, -42, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'esenler-belediye': {
        // Wide 3-level cut-and-cover civic hub (-30 m), translucent outer diaphragm box with depthWrite: false
        this._addBoxWithEdges(
          THREE,
          uGroup,
          124,
          26,
          30,
          0,
          -13,
          0,
          0xe8f5ee,
          0x04783b,
          true,
          0.36,
          { depthWrite: false, renderOrder: 2 }
        );
        this._addBoxWithEdges(THREE, uGroup, 112, 5, 26, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        this._addBoxWithEdges(THREE, uGroup, 102, 5, 24, 0, -19, 0, 0xf1f5f9, 0x04783b, true, 0.8);
        this._addCavern(THREE, uGroup, 136, 22, 9.5, 0, -30, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'bagcilar-ciftlik': {
        // Shallow -25 m watertight cut-and-cover box (depthWrite: false on outer shell)
        this._addBoxWithEdges(
          THREE,
          uGroup,
          116,
          22,
          28,
          0,
          -11,
          0,
          0xe8f5ee,
          0x04783b,
          true,
          0.38,
          { depthWrite: false, renderOrder: 2 }
        );
        this._addBoxWithEdges(THREE, uGroup, 106, 5.5, 24, 0, -10, 0, 0xffffff, 0x04783b, true, 0.84);
        this._addCavern(THREE, uGroup, 132, 20, 9, 0, -25, 0, 0x059a4d, 0x04783b, true);
        break;
      }
      case 'kirazli': {
        // Shared B1 concourse (2 grounded warm skylights) + real-angle M3 (B2 -22 m) + M1B (B3 -31.5 m) + M2 same-floor B2 hall + M2 cavern (-27 m)
        this._addBoxWithEdges(THREE, sGroup, 16, 1.6, 10, -16, 0.8, -8, 0xfef08a, 0x0e1e36, false, 0.92);
        this._addBoxWithEdges(THREE, sGroup, 16, 1.6, 10, 16, 0.8, -8, 0xfef08a, 0x0e1e36, false, 0.92);
        this._addBoxWithEdges(THREE, uGroup, 122, 5.5, 36, 0, -9, 0, 0xffffff, 0x0e1e36, true, 0.82);

        // M2 Vision Platform Cavern centered cleanly on the M2 Vision tube centerline (z = 0, y = -27 m)
        this._addCavern(THREE, uGroup, 130, 18, 8.5, 0, -27, 0, 0x059a4d, 0x04783b, true);

        // Real-angle existing M3 cyan cavern at B2 (-22 m) along tracks.m3
        const { rotY: m3RotY, nearestPos: m3Pos } = computeTrackTangentAt(st.lat, st.lon, this.geometry.tracks.m3, llToLocal);
        const m3Group = new THREE.Group();
        m3Group.position.set(m3Pos.x, 0, m3Pos.z);
        m3Group.rotation.y = m3RotY;
        this._addCavern(THREE, m3Group, 126, 17, 8.0, 0, -22, 0, 0x00a9e0, 0x0e1e36);
        undergroundScene.add(m3Group);

        // Real-angle existing M1B red cavern at B3 (-31.5 m, cleanly below M3 without clipping) along tracks.m1b
        const { rotY: m1bRotY, nearestPos: m1bPos } = computeTrackTangentAt(st.lat, st.lon, this.geometry.tracks.m1b, llToLocal);
        const m1bGroup = new THREE.Group();
        m1bGroup.position.set(m1bPos.x, 0, m1bPos.z);
        m1bGroup.rotation.y = m1bRotY;
        this._addCavern(THREE, m1bGroup, 130, 17, 8.0, 0, -31.5, 0, 0xc8102e, 0x0e1e36);
        undergroundScene.add(m1bGroup);

        // Priority Same-Floor M2 B2 Entry & Transfer Hall at -22 m linking M3 directly to M2 without overlapping either cavern
        const midX = (stPos.x + m3Pos.x) * 0.5;
        const midZ = (stPos.z + m3Pos.z) * 0.5;
        const bridgeDx = m3Pos.x - stPos.x;
        const bridgeDz = m3Pos.z - stPos.z;
        const bridgeLen = Math.max(18, Math.hypot(bridgeDx, bridgeDz));
        const bridgeGroup = new THREE.Group();
        bridgeGroup.position.set(midX, 0, midZ);
        bridgeGroup.rotation.y = Math.atan2(-bridgeDz, bridgeDx);
        this._addBoxWithEdges(THREE, bridgeGroup, bridgeLen * 0.72, 6.2, 16, 0, -19.5, 0, 0xd1fae5, 0x04783b, true, 0.84);
        this._addClampedShaft(THREE, bridgeGroup, 14, 14, 0, 0, -11.75, -16.4, 0x059a4d, 0x0e1e36, 0.78);
        undergroundScene.add(bridgeGroup);
        break;
      }
      default: {
        // Hamidiye (-51 m elliptical shaft) & Sular İdaresi (-54 m twin shafts), strictly clamped
        const isTwin = st.id === 'sular-idaresi';
        this._addBoxWithEdges(THREE, uGroup, 94, 5.5, 24, 0, -9, 0, 0xffffff, 0x04783b, true, 0.82);
        const yTop = -11.75;
        const yBottom = d + 5.6;
        if (isTwin) {
          this._addClampedShaft(THREE, uGroup, 16, 14, -22, 0, yTop, yBottom, 0xd1fae5, 0x04783b, 0.74);
          this._addClampedShaft(THREE, uGroup, 16, 14, 22, 0, yTop, yBottom, 0xd1fae5, 0x04783b, 0.74);
        } else {
          const shaftH = Math.max(2, yTop - yBottom);
          const shaftGeo = new THREE.CylinderGeometry(11, 11, shaftH, 18);
          const shaftMat = this._registerUndergroundMat(
            new THREE.MeshStandardMaterial({ color: 0xd1fae5, roughness: 0.4 }),
            0.74
          );
          const shaft = new THREE.Mesh(shaftGeo, shaftMat);
          shaft.scale.set(1.6, 1, 0.9);
          shaft.position.set(0, (yTop + yBottom) * 0.5, 0);
          uGroup.add(shaft);
        }
        this._addCavern(THREE, uGroup, 134, 20, 9.5, 0, d, 0, 0x059a4d, 0x04783b, isVision);
        break;
      }
    }
  }

  _buildReal3DExits(THREE, st, stPos, stRotY, undergroundScene, surfaceScene, llToLocal) {
    const exits = STATION_EXITS[st.id] || [];
    const dirX = Math.cos(stRotY);
    const dirZ = -Math.sin(stRotY);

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
        this._addBoxWithEdges(THREE, exSurfGroup, 15.5, 0.8, 11.2, 0, 5.6, 0, 0x059a4d, 0x0e1e36, false, 1);
      } else if (ex.badgeOnly && ex.badges.includes('T4')) {
        // Bosna Exit 2: Compact green transfer gate connected to the single real-angle orange T4 shelter (no duplicate T4 box)
        this._addBoxWithEdges(THREE, exSurfGroup, 8, 3.2, 6, 0, 1.6, 0, 0x059a4d, 0x0e1e36, false, 0.94);
      } else if (ex.kind === 'skybridge') {
        // Alibeyköy Exit 1: Elevated T5 skybridge landing tower (reaches y = 14 m skybridge)
        this._addBoxWithEdges(THREE, exSurfGroup, 9, 14.5, 7.5, 0, 7.25, 0, 0x04783b, 0x0e1e36, false, 0.92);
      } else if (st.structure === 'viaduct') {
        // Atlas Üniversitesi-Vadi Exits 1 & 2: Grounded flood-curbed glass-and-navy lift tower rising up to +18.5 m sky-walkway
        const towerH = ATLAS_DECK_Y + 2.4;
        this._addBoxWithEdges(THREE, exSurfGroup, 14, 1.2, 12, 0, 0.6, 0, 0x0e1e36, 0x334155, false, 1);
        this._addBoxWithEdges(THREE, exSurfGroup, 10.5, towerH - 1.2, 9.5, 0, 1.2 + (towerH - 1.2) * 0.5, 0, 0xdbeafe, 0x0e1e36, false, 0.84);
        this._addBoxWithEdges(THREE, exSurfGroup, 12.2, 1.0, 11.0, 0, towerH + 0.5, 0, 0x059a4d, 0x0e1e36, false, 1);
      } else {
        const curbH = st.id === 'bagcilar-ciftlik'
          ? 0.9
          : (ex.kind === 'flood-curb' ? 1.3 : (ex.kind === 'below-valley' ? 1.1 : 0));
        this._addHeadhouse(THREE, exSurfGroup, 0, 0, curbH, true);
      }
      surfaceScene.add(exSurfGroup);

      // Connect exit to station structure accurately
      if (st.structure === 'viaduct') {
        // Horizontal elevated sky-walkway from lift tower top (+18.5 m) to nearest platform end (+18.5 m)
        const dockOffset = 46; // connects cleanly to west side of the 128 m platform
        const dockX = stPos.x + dirX * dockOffset;
        const dockZ = stPos.z + dirZ * dockOffset;
        const wDx = dockX - exPos.x;
        const wDz = dockZ - exPos.z;
        const wLen = Math.hypot(wDx, wDz);
        if (wLen > 4) {
          const walkGroup = new THREE.Group();
          walkGroup.position.set((exPos.x + dockX) * 0.5, ATLAS_DECK_Y + 0.8, (exPos.z + dockZ) * 0.5);
          walkGroup.rotation.y = Math.atan2(-wDz, wDx);
          this._addBoxWithEdges(THREE, walkGroup, wLen, 2.8, 5.2, 0, 0, 0, 0x04783b, 0x0e1e36, false, 0.92);
          // Grounded support pier at walkway midpoint
          const colH = ATLAS_DECK_Y - 0.6;
          this._addBoxWithEdges(THREE, walkGroup, 2.2, colH, 2.4, 0, -(colH * 0.5 + 1.4), 0, 0x94a3b8, 0x475569, false, 1);
          surfaceScene.add(walkGroup);
          this.viaductMeshes.push(walkGroup, exSurfGroup);
        } else {
          this.viaductMeshes.push(exSurfGroup);
        }
      } else if (ex.kind === 'skybridge') {
        // Passive above-ground skybridge already spans the Alibeyköy flood plain; NEVER draw an underground tunnel here
        return;
      } else if (horizDist > 6) {
        let startY = -4;
        let targetY = -9;
        let tubeColor = 0x6ee7b7;
        let tubeRadius = 2.6;

        if (ex.kind === 'b5-underpass') {
          // Seyrantepe Exit 3 connects via deep B5 underpass tunnel (-40 m) under O-2
          startY = -40;
          targetY = -40;
          tubeColor = 0xfde68a;
          tubeRadius = 3.6;
        } else if (ex.kind === 'below-valley') {
          targetY = -65;
          tubeColor = 0x34d399;
          tubeRadius = 3.6;
        } else if (ex.kind === 'elevation-diff') {
          targetY = -22;
          tubeColor = 0x6ee7b7;
          tubeRadius = 3.0;
        }

        // Grounded vertical drop shaft from street headhouse (y = 0) down to adit start (startY) so adits never float
        const dropH = Math.abs(startY);
        const dropGeo = new THREE.CylinderGeometry(2.3, 2.3, dropH, 10);
        const dropMat = this._registerUndergroundMat(
          new THREE.MeshStandardMaterial({ color: tubeColor, roughness: 0.45 }),
          0.76
        );
        const dropShaft = new THREE.Mesh(dropGeo, dropMat);
        dropShaft.position.set(exPos.x, -dropH * 0.5, exPos.z);
        undergroundScene.add(dropShaft);

        const aditCurve = new THREE.LineCurve3(
          new THREE.Vector3(exPos.x, startY, exPos.z),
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
    const fallbackPrefix = this.getLang() === 'tr' ? 'Çıkış' : 'Exit';
    exits.forEach((ex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map3d-exit-pin';
      const titleText = ex.places.length ? ex.places[0] : (ex.badges[0] || `${fallbackPrefix} ${ex.num}`);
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

  _getFocusPadding() {
    const isDesktop = window.innerWidth > 960;
    return isDesktop
      ? { top: 48, bottom: 72, left: 260, right: 360 }
      : { top: 44, bottom: 68, left: 20, right: 20 };
  }

  flyToExit(lat, lon) {
    if (!this.isReady) return;
    this.stopOrbit();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.map.flyTo({
      center: [lon, lat],
      zoom: 17.5,
      pitch: 62,
      padding: this._getFocusPadding(),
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
    this.viaductMeshes.forEach((obj) => {
      obj.visible = Boolean(st.showViaduct);
    });
    // Hide only text/depth spans when labels are toggled off so station pins stay clickable
    this.markers.forEach(({ btn }) => {
      btn.querySelectorAll('.map3d-pin-name, .map3d-pin-depth').forEach((el) => {
        el.hidden = !st.showLabels;
      });
    });
    this._render3DExitMarkers(this.selectedStationId);
    this.map.triggerRepaint();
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
    this.onOrbitChange?.(true);
    const step = () => {
      if (!this.orbitActive || !this.map) return;
      this.map.rotateTo((this.map.getBearing() + 0.18) % 360, { duration: 0 });
      this.orbitRaf = requestAnimationFrame(step);
    };
    this.orbitRaf = requestAnimationFrame(step);
    return true;
  }

  stopOrbit() {
    const wasActive = this.orbitActive;
    this.orbitActive = false;
    if (this.orbitRaf) {
      cancelAnimationFrame(this.orbitRaf);
      this.orbitRaf = null;
    }
    if (wasActive || this.onOrbitChange) {
      this.onOrbitChange?.(false);
    }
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
        zoom: st.structure === 'viaduct' ? 16.3 : 16.4,
        pitch: 60,
        bearing,
        padding: this._getFocusPadding(),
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
