import { UI_TEXT, BRANCH_STATIONS, CONTEXT_STATIONS } from './data/stations.js';
import { STATION_EXITS } from './data/exits.js';
import { exportMapSVG, layoutExportLabels } from './export.js';
import { STRUCTURE_STATION_IDS, STATION_STRUCTURES, buildStationStructureSvg } from './structures.js';
import { Corridor3DController } from './map3d.js';

const BASEMAPS = {
  osm: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 19,
      crossOrigin: 'anonymous',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      maxZoom: 19,
      crossOrigin: 'anonymous',
      attribution: 'Tiles &copy; Esri - Source: Esri, Maxar, Earthstar Geographics'
    }
  }
};

const state = {
  lang: 'tr',
  basemap: 'osm',
  selectedStationId: null,
  activeTab: 'station',
  profileMode: 'sular',
  elevDockOpen: false,
  structureModalStationId: null,
  signModalStationId: null,
  is3DMode: false,
  xray3D: true,
  showContext: true,
  showViaduct: true,
  showLabels: true,
  showExits: true,
  tileErrors: 0
};

let map = null;
let controller3D = null;
let geometry = null;
let tileLayer = null;
const layers = {
  context: null,
  route: null,
  viaduct: null,
  viaductBadge: null,
  exits: null,
  stations: null,
  labels: null
};
const stationMarkerMap = new Map();
const exitMarkerMap = new Map();

function t() {
  return UI_TEXT[state.lang];
}

function fmtKm(meters) {
  const val = (meters / 1000).toFixed(2);
  return state.lang === 'tr' ? val.replace('.', ',') : val;
}

function fmtDist(meters) {
  if (meters >= 1000) return `${fmtKm(meters)} km`;
  return `${Math.round(meters)} m`;
}

function showInfoBanner(msg, timeoutMs = 3400) {
  const el = document.getElementById('export-status');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => {
    el.hidden = true;
  }, timeoutMs);
}

function createPortalIcon(angleDeg, labelText) {
  return L.divIcon({
    className: 'portal-marker-wrap',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    html: `<div title="${labelText}" style="width:22px;height:22px;display:flex;align-items:center;justify-content:center;transform:rotate(${angleDeg}deg);">
      <svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">
        <path d="M4 18V9a7 7 0 0 1 14 0v9H4z" fill="#FEF3C7" stroke="#0E1E36" stroke-width="2.2"/>
        <path d="M8 18v-7a3 3 0 0 1 6 0v7" fill="#0E1E36"/>
      </svg>
    </div>`
  });
}

function createStationIcon(station, isSelected) {
  const isInterchange = station.transfers.length > 0;
  const isViaduct = station.structure === 'viaduct';
  const isVision = station.status === 'vision';
  const size = isSelected ? 26 : (isInterchange ? 22 : 18);
  const ring = isSelected ? '0 0 0 5px rgba(4, 120, 59, 0.32)' : '0 1px 4px rgba(14,30,54,0.35)';

  if (isInterchange) {
    return L.divIcon({
      className: 'station-icon-wrap',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<button type="button" class="map-station-btn" aria-label="${station.name}" style="width:${size}px;height:${size}px;border-radius:50%;background:#FFFFFF;border:4px solid #0E1E36;box-shadow:inset 0 0 0 2.5px #059A4D, ${ring};padding:0;display:block;"></button>`
    });
  }

  const borderColor = isViaduct ? '#78350F' : '#059A4D';
  const borderStyle = isVision ? 'dashed' : 'solid';
  const fillColor = isSelected ? '#0E1E36' : '#FFFFFF';
  return L.divIcon({
    className: 'station-icon-wrap',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<button type="button" class="map-station-btn" aria-label="${station.name}" style="width:${size}px;height:${size}px;border-radius:50%;background:${fillColor};border:3.5px ${borderStyle} ${borderColor};box-shadow:${ring};padding:0;display:block;"></button>`
  });
}

function bearingDeg(p1, p2) {
  const dLat = p2[0] - p1[0];
  const dLon = (p2[1] - p1[1]) * Math.cos((p1[0] * Math.PI) / 180);
  return (Math.atan2(dLon, dLat) * 180) / Math.PI;
}

function addViaductPierTicks(coords, targetGroup) {
  const cosLat = Math.cos((41.10 * Math.PI) / 180);
  const mPerDegLat = 111320;
  const mPerDegLon = 111320 * cosLat;
  const spacingM = 42;
  const halfWidthM = 13;

  let acc = spacingM * 0.5;
  for (let i = 1; i < coords.length; i++) {
    const [lat1, lon1] = coords[i - 1];
    const [lat2, lon2] = coords[i];
    const dx = (lon2 - lon1) * mPerDegLon;
    const dy = (lat2 - lat1) * mPerDegLat;
    const len = Math.hypot(dx, dy);
    if (len < 0.1) continue;
    const nx = -dy / len;
    const ny = dx / len;

    let d = acc;
    while (d <= len) {
      const f = d / len;
      const clat = lat1 + (lat2 - lat1) * f;
      const clon = lon1 + (lon2 - lon1) * f;
      const dLat = (ny * halfWidthM) / mPerDegLat;
      const dLon = (nx * halfWidthM) / mPerDegLon;
      L.polyline(
        [
          [clat - dLat, clon - dLon],
          [clat + dLat, clon + dLon]
        ],
        { color: '#78350F', weight: 2.2, opacity: 0.9, interactive: false }
      ).addTo(targetGroup);
      d += spacingM;
    }
    acc = d - len;
  }
}

function setBasemap(key) {
  if (!BASEMAPS[key] || !map) return;
  state.basemap = key;
  state.tileErrors = 0;
  document.getElementById('map-error').hidden = true;
  if (controller3D) controller3D.setBasemap(key);

  if (tileLayer) map.removeLayer(tileLayer);

  const loadingBanner = document.getElementById('map-loading');
  loadingBanner.hidden = false;

  const cfg = BASEMAPS[key];
  tileLayer = L.tileLayer(cfg.url, cfg.options);

  tileLayer.on('load', () => {
    loadingBanner.hidden = true;
  });

  tileLayer.on('tileerror', () => {
    state.tileErrors += 1;
    if (state.tileErrors >= 4) {
      loadingBanner.hidden = true;
      document.getElementById('map-error').hidden = false;
    }
  });

  tileLayer.addTo(map);
  tileLayer.bringToBack();

  document.querySelectorAll('.seg-btn[data-basemap]').forEach((btn) => {
    const active = btn.dataset.basemap === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderMapLayers() {
  const c = geometry.colors;

  Object.values(layers).forEach((grp) => grp && grp.clearLayers());
  stationMarkerMap.clear();

  // 1. Existing context lines (M1B, M2 trunk, M3, full M7, T4, T5, F3)
  const addContextLine = (coords, color, weight, name) => {
    if (!coords || coords.length < 2) return;
    L.polyline(coords, { color: '#FFFFFF', weight: weight + 3, opacity: 0.85, interactive: false }).addTo(layers.context);
    L.polyline(coords, { color, weight, opacity: 0.8 })
      .bindTooltip(name, { sticky: true, className: 'metro-station-tooltip metro-station-tooltip--context' })
      .addTo(layers.context);
  };

  addContextLine(geometry.tracks.m1b, c.M1B, 4, 'M1B Yenikapı - Kirazlı');
  addContextLine(geometry.tracks.m2Trunk, c.M2, 4, 'M2 Yenikapı - Hacıosman');
  addContextLine(geometry.tracks.m3, c.M3, 4, 'M3 Bakırköy Sahil - Kayaşehir Merkez');
  addContextLine(geometry.tracks.m7, c.M7, 4.5, 'M7 Yıldız - Mahmutbey');
  addContextLine(geometry.tracks.t4, c.T4, 3.8, 'T4 Topkapı - Mescid-i Selam');
  addContextLine(geometry.tracks.t5, c.T5, 3.8, 'T5 Eminönü - Alibeyköy Cep Otogarı');
  addContextLine(geometry.tracks.f3, c.F3, 3.4, 'F3 Seyrantepe - Vadistanbul');

  CONTEXT_STATIONS.forEach((st) => {
    const color = c[st.line] || '#475569';
    const dot = L.circleMarker([st.lat, st.lon], {
      radius: 4.2,
      color,
      weight: 2.4,
      fillColor: '#FFFFFF',
      fillOpacity: 1
    }).addTo(layers.context);
    dot.bindTooltip(`${st.line} · ${st.name}`, {
      direction: 'top',
      offset: [0, -6],
      className: 'metro-station-tooltip metro-station-tooltip--context'
    });
  });

  // 2. Official İBB M2 Branch (Sanayi - Seyrantepe - Çırçır, SOLID continuous green)
  L.polyline(geometry.tracks.m2BranchExisting, { color: '#FFFFFF', weight: 10.5, opacity: 0.95, interactive: false }).addTo(layers.route);
  L.polyline(geometry.tracks.m2BranchExisting, { color: c.M2, weight: 6.2, opacity: 1 }).addTo(layers.route);

  L.polyline(geometry.tracks.m2ExtFull, { color: '#FFFFFF', weight: 10.5, opacity: 0.95, interactive: false }).addTo(layers.route);
  L.polyline(geometry.tracks.m2ExtFull, { color: c.M2, weight: 6.2, opacity: 1 }).addTo(layers.route);

  // 3. Vision Extension (Çırçır - Kirazlı, DASHED M2 green, non-İBB conceptual extension)
  L.polyline(geometry.tracks.m2VisionExt, {
    color: '#FFFFFF',
    weight: 10,
    opacity: 0.92,
    dashArray: '11 9',
    lineCap: 'butt',
    interactive: false
  }).addTo(layers.route);
  L.polyline(geometry.tracks.m2VisionExt, {
    color: c.M2,
    weight: 5.8,
    opacity: 0.96,
    dashArray: '11 9',
    lineCap: 'butt'
  })
    .bindTooltip(t().legendVision, { sticky: true, className: 'metro-station-tooltip metro-station-tooltip--vision' })
    .addTo(layers.route);

  // 4. Cendere Metro Viaduct Deck, Pier Ticks, Tunnel Portals & Engineering Badges
  L.polyline(geometry.tracks.m2ExtViaduct, { color: '#78350F', weight: 15, opacity: 0.94, lineCap: 'butt' }).addTo(layers.viaduct);
  L.polyline(geometry.tracks.m2ExtViaduct, { color: '#FEF3C7', weight: 11, opacity: 1, lineCap: 'butt' }).addTo(layers.viaduct);
  addViaductPierTicks(geometry.tracks.m2ExtViaduct, layers.viaduct);
  L.polyline(geometry.tracks.m2ExtViaduct, { color: c.M2, weight: 6.2, opacity: 1 }).addTo(layers.viaduct);

  const vCoords = geometry.tracks.m2ExtViaduct;
  const eastAngle = bearingDeg(vCoords[0], vCoords[3]);
  const westAngle = bearingDeg(vCoords[vCoords.length - 1], vCoords[vCoords.length - 4]);

  L.marker([geometry.portals.east.lat, geometry.portals.east.lon], {
    icon: createPortalIcon(eastAngle, t().portalEastLabel),
    zIndexOffset: 250
  })
    .bindTooltip(`${t().portalEastLabel} (${geometry.portals.east.elevM} m)`, {
      direction: 'top',
      offset: [0, -10],
      className: 'metro-station-tooltip metro-station-tooltip--viaduct'
    })
    .on('click', () => openProfile('cendere', true))
    .addTo(layers.viaduct);

  L.marker([geometry.portals.west.lat, geometry.portals.west.lon], {
    icon: createPortalIcon(westAngle, t().portalWestLabel),
    zIndexOffset: 250
  })
    .bindTooltip(`${t().portalWestLabel} (${geometry.portals.west.elevM} m)`, {
      direction: 'bottom',
      offset: [0, 10],
      className: 'metro-station-tooltip metro-station-tooltip--viaduct'
    })
    .on('click', () => openProfile('cendere', true))
    .addTo(layers.viaduct);

  // Engineering callouts shown at zoom >= 14
  L.marker([41.10048, 28.97899], {
    icon: L.divIcon({
      className: 'viaduct-label-anchor',
      iconSize: [0, 0],
      html: `<button type="button" class="viaduct-callout-marker" style="transform:translate(-50%, 16px);">${t().viaductMapBadge}</button>`
    }),
    zIndexOffset: 300
  })
    .on('click', () => openProfile('cendere', true))
    .addTo(layers.viaductBadge);

  const slopeMid = geometry.meta.sularAlibeykoyEngineering?.midpointCoord || [41.0879, 28.9548];
  L.marker(slopeMid, {
    icon: L.divIcon({
      className: 'viaduct-label-anchor',
      iconSize: [0, 0],
      html: `<button type="button" class="slope-callout-marker" style="transform:translate(-50%, -26px);">${t().slopeMapBadge}</button>`
    }),
    zIndexOffset: 290
  })
    .on('click', () => openProfile('sular', true))
    .addTo(layers.viaductBadge);

  const vialandMid = geometry.meta.visionEngineering?.vialandValleyCoord || [41.0668, 28.9167];
  L.marker(vialandMid, {
    icon: L.divIcon({
      className: 'viaduct-label-anchor',
      iconSize: [0, 0],
      html: `<button type="button" class="slope-callout-marker" style="border-style:dashed;transform:translate(16px, -12px);">${t().vialandValleyBadge}</button>`
    }),
    zIndexOffset: 290
  })
    .on('click', () => openProfile('vision', true))
    .addTo(layers.viaductBadge);

  // 5. All 13 Branch & Vision Stations
  BRANCH_STATIONS.forEach((st) => {
    const isSelected = state.selectedStationId === st.id;
    const marker = L.marker([st.lat, st.lon], {
      icon: createStationIcon(st, isSelected),
      zIndexOffset: isSelected ? 600 : 450
    });

    marker.on('click', () => selectStation(st.id, true));
    marker.addTo(layers.stations);
    stationMarkerMap.set(st.id, marker);
  });

  renderMapExits();
  renderMapStationLabels();
  syncLayerVisibility();
}

function renderMapExits() {
  if (!map || !layers.exits) return;
  layers.exits.clearLayers();
  exitMarkerMap.clear();
  if (!state.showExits) return;

  const zoom = map.getZoom();
  const showAll = zoom >= 15;

  BRANCH_STATIONS.forEach((st) => {
    const isActiveStation = state.selectedStationId === st.id;
    if (!showAll && !isActiveStation) return;

    const exits = STATION_EXITS[st.id] || [];
    exits.forEach((ex) => {
      L.polyline(
        [
          [st.lat, st.lon],
          [ex.lat, ex.lon]
        ],
        {
          color: ex.kind === 'below-valley' || ex.kind === 'elevation-diff' ? '#04783B' : '#0E1E36',
          weight: isActiveStation ? 2.6 : 1.8,
          opacity: isActiveStation ? 0.78 : 0.45,
          dashArray: ex.kind === 'skybridge' ? null : '4 4',
          interactive: false
        }
      ).addTo(layers.exits);

      let extraCls = isActiveStation ? ' is-active-station' : '';
      if (ex.badgeOnly && ex.badges.includes('T4')) extraCls += ' map-exit-btn--t4';
      else if (ex.kind === 'indoor-avm') extraCls += ' map-exit-btn--avm';

      const destText = ex.places.length
        ? ex.places.join(', ')
        : ex.badges.join(' / ');
      const noticeSuffix = ex.hoursNotice ? ` · ${ex.hoursNotice[state.lang]}` : '';
      const tipText = `${st.name} · ${state.lang === 'tr' ? 'Çıkış' : 'Exit'} ${ex.num}: ${destText}${noticeSuffix}`;

      const marker = L.marker([ex.lat, ex.lon], {
        zIndexOffset: isActiveStation ? 640 : 420,
        icon: L.divIcon({
          className: 'map-exit-anchor',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
          html: `<button type="button" class="map-exit-btn${extraCls}" aria-label="${escapeHtml(tipText)}">${ex.num}</button>`
        })
      });

      marker.bindTooltip(escapeHtml(tipText), {
        direction: 'top',
        offset: [0, -12],
        className: 'metro-station-tooltip'
      });

      marker.on('click', () => {
        if (state.selectedStationId !== st.id) {
          selectStation(st.id, false, 'station');
        }
        focusExitOnMap(st.id, ex);
      });

      marker.addTo(layers.exits);
      exitMarkerMap.set(`${st.id}:${ex.num}`, marker);
    });
  });
}

function focusExitOnMap(stationId, exitObj) {
  if (!exitObj) return;
  if (!state.showExits) {
    state.showExits = true;
    const chk = document.getElementById('chk-exits');
    if (chk) chk.checked = true;
    syncLayerVisibility();
  }
  if (state.is3DMode && controller3D) {
    controller3D.flyToExit(exitObj.lat, exitObj.lon);
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  map.flyTo([exitObj.lat, exitObj.lon], Math.max(map.getZoom(), 17), {
    animate: !reduceMotion,
    duration: 0.55
  });
  const m = exitMarkerMap.get(`${stationId}:${exitObj.num}`);
  if (m) m.openTooltip();
}

let labelMeasureCtx = null;

function measureLabelWidth(text, isCompact) {
  if (!labelMeasureCtx) {
    const c = document.createElement('canvas');
    labelMeasureCtx = c.getContext('2d');
  }
  labelMeasureCtx.font = isCompact
    ? '700 10.5px "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    : '700 12px "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  return Math.ceil(labelMeasureCtx.measureText(text).width) + (isCompact ? 14 : 18);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMapStationLabels() {
  if (!map || !layers.labels) return;
  layers.labels.clearLayers();
  if (!state.showLabels) return;

  const zoom = map.getZoom();
  const isCompact = window.innerWidth <= 600;
  const labelH = isCompact ? 19 : 23;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const items = BRANCH_STATIONS.map((st) => {
    const pt = map.project([st.lat, st.lon], zoom);
    const isInterchange = st.transfers.length > 0;
    const isSelected = state.selectedStationId === st.id;
    const r = (isSelected ? 13 : (isInterchange ? 11 : 9)) + 3;
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;

    return {
      id: st.id,
      station: st,
      x: pt.x,
      y: pt.y,
      r,
      w: measureLabelWidth(st.name, isCompact),
      h: labelH,
      preferredDir: st.labelDir || 'top'
    };
  });

  const placed = layoutExportLabels(items, {
    left: minX - 600,
    right: maxX + 600,
    top: minY - 600,
    bottom: maxY + 600
  });

  placed.forEach(({ item, rect }) => {
    const st = item.station;
    const isViaduct = st.structure === 'viaduct';
    const isVision = st.status === 'vision';
    const dx = +(rect.x - item.x).toFixed(1);
    const dy = +(rect.y - item.y).toFixed(1);

    const pillClass = isViaduct
      ? 'map-label-pill metro-station-tooltip metro-station-tooltip--viaduct'
      : (isVision
          ? 'map-label-pill metro-station-tooltip metro-station-tooltip--vision'
          : 'map-label-pill metro-station-tooltip');

    let leaderSvg = '';
    if (rect.leader) {
      const cx = Math.max(rect.x, Math.min(item.x, rect.x + rect.w));
      const cy = Math.max(rect.y, Math.min(item.y, rect.y + rect.h));
      const lx = +(cx - item.x).toFixed(1);
      const ly = +(cy - item.y).toFixed(1);
      const stroke = isViaduct ? '#92400E' : '#475569';
      leaderSvg = `<svg class="map-label-leader" width="1" height="1" aria-hidden="true"><line x1="0" y1="0" x2="${lx}" y2="${ly}" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    }

    L.marker([st.lat, st.lon], {
      interactive: false,
      keyboard: false,
      zIndexOffset: isViaduct ? 520 : 500,
      icon: L.divIcon({
        className: 'map-label-anchor',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
        html: `${leaderSvg}<span class="${pillClass}" style="left:${dx}px;top:${dy}px;height:${rect.h}px;">${escapeHtml(st.name)}</span>`
      })
    }).addTo(layers.labels);
  });
}

function syncLayerVisibility() {
  if (state.showContext) layers.context.addTo(map);
  else map.removeLayer(layers.context);

  if (state.showViaduct) layers.viaduct.addTo(map);
  else map.removeLayer(layers.viaduct);

  if (state.showViaduct && map.getZoom() >= 14) layers.viaductBadge.addTo(map);
  else map.removeLayer(layers.viaductBadge);

  if (state.showExits) {
    layers.exits.addTo(map);
    renderMapExits();
  } else {
    map.removeLayer(layers.exits);
  }

  if (state.showLabels) {
    layers.labels.addTo(map);
    if (layers.labels.getLayers().length === 0) renderMapStationLabels();
  } else {
    map.removeLayer(layers.labels);
  }
  if (controller3D) controller3D.syncLayers();
}

function getCumulativeDistances() {
  const cum = [0];
  for (let i = 0; i < geometry.segmentDistancesM.length; i++) {
    cum.push(cum[i] + geometry.segmentDistancesM[i]);
  }
  return cum;
}

function renderStripDiagram() {
  const list = document.getElementById('strip-list');
  list.innerHTML = '';

  BRANCH_STATIONS.forEach((st, idx) => {
    const li = document.createElement('li');
    let cls = 'strip-node';
    if (st.structure === 'viaduct') cls += ' strip-node--viaduct';
    if (st.id === 'circir') cls += ' strip-node--vision-after';
    if (st.status === 'vision') cls += ' strip-node--vision';
    li.className = cls;

    if (idx < BRANCH_STATIONS.length - 1) {
      const distSpan = document.createElement('span');
      distSpan.className = 'strip-dist-label';
      distSpan.textContent = fmtDist(geometry.segmentDistancesM[idx]);
      li.appendChild(distSpan);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'strip-station-btn';
    btn.dataset.stationId = st.id;
    if (state.selectedStationId === st.id) {
      btn.setAttribute('aria-current', 'location');
    }

    const topMeta = document.createElement('span');
    topMeta.className = 'strip-meta-top';
    if (st.structure === 'viaduct') {
      topMeta.innerHTML = `<span class="strip-viaduct-chip">${t().viaductChip}</span>`;
    } else if (st.status === 'existing') {
      topMeta.innerHTML = `<span class="strip-existing-chip">${t().existingChip}</span>`;
    } else if (st.status === 'vision') {
      topMeta.innerHTML = `<span class="strip-vision-chip">${t().visionChip}</span>`;
    }
    btn.appendChild(topMeta);

    const dot = document.createElement('span');
    let dotCls = 'strip-dot';
    if (st.transfers.length > 0) dotCls += ' strip-dot--interchange';
    else if (st.status === 'vision') dotCls += ' strip-dot--vision';
    dot.className = dotCls;
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(dot);

    const nameSpan = document.createElement('span');
    nameSpan.className = 'strip-name';
    nameSpan.textContent = st.name;
    btn.appendChild(nameSpan);

    const transfersDiv = document.createElement('span');
    transfersDiv.className = 'strip-transfers';
    st.transfers.forEach((tr) => {
      const pill = document.createElement('span');
      pill.className = `mini-pill mini-pill--${tr.line.toLowerCase()}`;
      pill.textContent = tr.line;
      transfersDiv.appendChild(pill);
    });
    if (st.hasUniversity) {
      const uniImg = document.createElement('img');
      uniImg.className = 'strip-uni-icon';
      uniImg.src = './assets/metro-istanbul-universite-ikonu.svg';
      uniImg.width = 18;
      uniImg.height = 18;
      uniImg.alt = state.lang === 'tr' ? 'Üniversite' : 'University';
      uniImg.title = state.lang === 'tr' ? 'Üniversite bağlantısı' : 'University access';
      transfersDiv.appendChild(uniImg);
    }
    btn.appendChild(transfersDiv);

    btn.addEventListener('click', () => selectStation(st.id, true));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && idx < BRANCH_STATIONS.length - 1) {
        e.preventDefault();
        const nextId = BRANCH_STATIONS[idx + 1].id;
        selectStation(nextId, true);
        list.querySelector(`[data-station-id="${nextId}"]`)?.focus();
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        const prevId = BRANCH_STATIONS[idx - 1].id;
        selectStation(prevId, true);
        list.querySelector(`[data-station-id="${prevId}"]`)?.focus();
      }
    });

    li.appendChild(btn);
    list.appendChild(li);
  });
}

function renderStationPanel() {
  const container = document.getElementById('panel-station');
  const txt = t();
  const cumDists = getCumulativeDistances();

  if (!state.selectedStationId) {
    container.innerHTML = `
      <p class="overview-intro">${txt.overviewIntro}</p>
      <ul class="overview-facts">
        <li><span>${txt.factTotal}</span><strong>${fmtKm(geometry.meta.totalWithVisionM)} km</strong></li>
        <li><span>${txt.factIbb}</span><strong>${fmtKm(geometry.meta.totalBranchM)} km</strong></li>
        <li><span>${txt.factVision}</span><strong>${fmtKm(geometry.meta.visionExtensionM)} km</strong></li>
        <li><span>${txt.factViaduct}</span><strong>${geometry.meta.viaductSpanM} m</strong></li>
        <li><span>${txt.factStations}</span><strong>${txt.factStationsVal}</strong></li>
      </ul>
      <div class="slope-callout-box">
        <h3>${txt.slopeBoxTitle}</h3>
        <p>${txt.slopeBoxDesc}</p>
        <button type="button" id="btn-overview-wide-graph" class="btn btn--primary btn--small">${txt.slopeBoxBtn}</button>
      </div>
      <div class="viaduct-callout-box">
        <h3>${txt.viaductBoxTitle}</h3>
        <p>${txt.viaductBoxDesc}</p>
        <button type="button" id="btn-overview-viaduct" class="btn btn--secondary btn--small">${txt.viaductBoxBtn}</button>
      </div>
    `;
    document.getElementById('btn-overview-wide-graph')?.addEventListener('click', () => setElevDockOpen(true));
    document.getElementById('btn-overview-viaduct')?.addEventListener('click', () => openProfile('cendere', true));
    return;
  }

  const idx = BRANCH_STATIONS.findIndex((s) => s.id === state.selectedStationId);
  const st = BRANCH_STATIONS[idx];
  const isViaduct = st.structure === 'viaduct';
  const prevDist = idx === 0 ? txt.metricStart : fmtDist(geometry.segmentDistancesM[idx - 1]);
  const cumDist = idx === 0 ? '0 m' : fmtDist(cumDists[idx]);
  const coordStr = `${st.lat.toFixed(6)}, ${st.lon.toFixed(6)}`;
  const railSign = st.railElevM > 0 ? '+' : '';
  const depthLabel = st.depthM > 0 ? `+${st.depthM} m` : `${st.depthM} m`;

  const statusLabel = st.status === 'existing'
    ? txt.statusExisting
    : (st.status === 'vision' ? txt.statusVision : txt.statusProject);
  const statusClass = st.status === 'existing'
    ? 'struct-tag--existing'
    : (st.status === 'vision' ? 'struct-tag--vision' : 'struct-tag--underground');

  const transfersHtml = st.transfers.length
    ? st.transfers
        .map(
          (tr) => `<div class="transfer-item">
            <span class="line-pill line-pill--${tr.line.toLowerCase()}">${tr.line}</span>
            <span>${tr.label[state.lang]}</span>
          </div>`
        )
        .join('')
    : `<p class="station-district">${txt.noTransfers}</p>`;

  const profileActionMode = st.status === 'vision'
    ? 'vision'
    : (st.id === 'sular-idaresi' || st.id === 'alibeykoy-otogar' || st.id === 'circir' ? 'sular' : (st.id === 'atlas-vadi' ? 'cendere' : null));
  const hasStructure = STRUCTURE_STATION_IDS.includes(st.id);
  const stationExits = STATION_EXITS[st.id] || [];

  const exitJumpHtml = stationExits
    .map((ex) => {
      const badgesHtml = (ex.badges || [])
        .map((b) => `<span class="mini-pill mini-pill--${b.toLowerCase()}">${escapeHtml(b)}</span>`)
        .join('');
      const uniIconHtml = ex.university
        ? `<img class="exit-uni-icon" src="./assets/metro-istanbul-universite-ikonu.svg" width="17" height="17" alt="${state.lang === 'tr' ? 'Üniversite' : 'University'}" />`
        : '';
      const placesText = ex.places.length
        ? `<span class="exit-jump-text">${escapeHtml(ex.places.join(', '))}</span>`
        : '';
      const noticeHtml = ex.hoursNotice
        ? `<span class="exit-jump-notice">${escapeHtml(ex.hoursNotice[state.lang])}</span>`
        : (ex.note ? `<span class="exit-jump-note">${escapeHtml(ex.note[state.lang])}</span>` : '');
      return `
        <button type="button" class="exit-jump-btn" data-exit-num="${ex.num}" title="${escapeHtml(txt.focusExitHint)}">
          <span class="exit-jump-num">${ex.num}</span>
          <span class="exit-jump-body">
            ${badgesHtml}
            ${uniIconHtml}
            ${placesText}
            ${noticeHtml}
          </span>
        </button>
      `;
    })
    .join('');

  const exitSignSectionHtml = stationExits.length
    ? `
      <div class="exit-sign-section">
        <div class="exit-sign-header">
          <h3>${txt.exitsSignHeading} (${stationExits.length})</h3>
          <button type="button" id="btn-expand-sign" class="btn btn--secondary btn--small">${txt.structExpand}</button>
        </div>
        <button type="button" id="btn-sign-card" class="exit-sign-card" aria-label="${escapeHtml(`${st.name} - ${txt.exitsSignHeading} (${txt.structExpand})`)}">
          <img class="exit-sign-img" src="./cikistabelalari/${st.id}.svg" alt="${escapeHtml(`${st.name} - M2 ${txt.exitsSignHeading}`)}" loading="eager" />
        </button>
        <div class="exit-jump-list">${exitJumpHtml}</div>
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="station-header-band">
      <div>
        <div class="station-seq">M2 · ${st.seq} / ${BRANCH_STATIONS.length}</div>
        <h2 class="station-name-heading">${st.name}</h2>
        <p class="station-district">${st.district[state.lang]}</p>
      </div>
    </div>

    <div class="tag-row">
      <span class="struct-tag ${isViaduct ? 'struct-tag--viaduct' : 'struct-tag--underground'}">
        ${isViaduct ? txt.stationTypeViaduct : txt.stationTypeUnderground}
      </span>
      <span class="struct-tag ${statusClass}">${statusLabel}</span>
    </div>

    <dl class="metrics-dl">
      <div>
        <dt>${txt.metricPrevDist}</dt>
        <dd>${prevDist}</dd>
      </div>
      <div>
        <dt>${txt.metricCumDist}</dt>
        <dd>${cumDist}</dd>
      </div>
      <div>
        <dt>${txt.metricGroundElev}</dt>
        <dd>${st.groundElevM} m</dd>
      </div>
      <div>
        <dt>${txt.metricRailDepth}</dt>
        <dd>${railSign}${st.railElevM} m (${depthLabel})</dd>
      </div>
    </dl>

    <p class="station-note">${st.note[state.lang]}</p>

    ${hasStructure ? `<button type="button" id="btn-station-structure" class="btn btn--primary btn--small">${txt.structViewBtn}</button>` : ''}
    ${profileActionMode ? `<button type="button" id="btn-station-profile" class="btn btn--secondary btn--small">${txt.openWideGraphBtn}</button>` : ''}

    ${exitSignSectionHtml}

    <div class="transfers-section">
      <h3>${txt.transfersHeading}</h3>
      <div class="transfer-list">${transfersHtml}</div>
    </div>

    <div class="coords-section">
      <h3>${txt.coordsHeading}</h3>
      <div class="coords-row">
        <span class="coords-text">${coordStr}</span>
        <button type="button" id="btn-copy-coords" class="btn btn--secondary btn--small">${txt.copyCoords}</button>
      </div>
    </div>

    <div class="station-nav-footer">
      <button type="button" id="btn-prev-st" class="btn btn--secondary" ${idx === 0 ? 'disabled' : ''}>${txt.prevStation}</button>
      <button type="button" id="btn-next-st" class="btn btn--secondary" ${idx === BRANCH_STATIONS.length - 1 ? 'disabled' : ''}>${txt.nextStation}</button>
    </div>
  `;

  document.getElementById('btn-station-structure')?.addEventListener('click', () => {
    switchTab('structure');
  });

  document.getElementById('btn-station-profile')?.addEventListener('click', () => {
    setElevDockOpen(true);
    if (profileActionMode) {
      state.profileMode = profileActionMode;
      renderViaductProfilePanel();
    }
  });

  document.getElementById('btn-expand-sign')?.addEventListener('click', () => {
    openSignModal(st.id);
  });

  document.getElementById('btn-sign-card')?.addEventListener('click', () => {
    openSignModal(st.id);
  });

  container.querySelectorAll('[data-exit-num]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = Number(btn.dataset.exitNum);
      const exObj = stationExits.find((e) => e.num === num);
      if (exObj) focusExitOnMap(st.id, exObj);
    });
  });

  document.getElementById('btn-copy-coords')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(coordStr);
      btn.textContent = txt.copiedCoords;
      setTimeout(() => { btn.textContent = txt.copyCoords; }, 1800);
    } catch {
      btn.textContent = coordStr;
    }
  });

  document.getElementById('btn-prev-st')?.addEventListener('click', () => {
    if (idx > 0) selectStation(BRANCH_STATIONS[idx - 1].id, true);
  });

  document.getElementById('btn-next-st')?.addEventListener('click', () => {
    if (idx < BRANCH_STATIONS.length - 1) selectStation(BRANCH_STATIONS[idx + 1].id, true);
  });
}

function buildStructureQuickChipsHtml(activeId, showHeading = true) {
  const txt = t();
  const chips = STRUCTURE_STATION_IDS.map((id) => {
    const st = BRANCH_STATIONS.find((s) => s.id === id);
    if (!st) return '';
    const active = id === activeId;
    return `<button type="button" class="structure-chip ${active ? 'is-active' : ''}" data-structure-station="${id}" aria-pressed="${active ? 'true' : 'false'}">${st.name}</button>`;
  }).join('');

  return `
    <div class="structure-quick-block">
      ${showHeading ? `<h3>${txt.structQuickHeading}</h3>` : ''}
      <div class="structure-chips">${chips}</div>
    </div>
  `;
}

function buildStructureDetailsHtml(stationId) {
  const txt = t();
  const spec = STATION_STRUCTURES[stationId];
  if (!spec) return '';
  const lang = state.lang;
  const realExits = STATION_EXITS[stationId];
  const exitsHtml = realExits && realExits.length
    ? realExits
        .map((ex) => {
          const badgeStr = (ex.badges || []).length ? `[${ex.badges.join('/')}] ` : '';
          const placeStr = ex.places.length ? ex.places.join(', ') : '';
          const noteStr = ex.hoursNotice
            ? ` (${ex.hoursNotice[lang]})`
            : (ex.note ? ` (${ex.note[lang]})` : '');
          return `<li><strong>${ex.num}.</strong> ${escapeHtml(`${badgeStr}${placeStr}${noteStr}`.trim())}</li>`;
        })
        .join('')
    : spec.exits[lang].map((ex) => `<li>${escapeHtml(ex)}</li>`).join('');

  return `
    <div class="structure-svg-wrap">
      ${buildStationStructureSvg(stationId, lang)}
    </div>

    <div class="structure-legend">
      <span class="structure-legend-item"><span class="struct-swatch" aria-hidden="true"></span>${txt.structLegendExisting}</span>
      <span class="structure-legend-item"><span class="struct-swatch struct-swatch--planned" aria-hidden="true"></span>${txt.structLegendPlanned}</span>
      <span class="structure-legend-item">${txt.structLegendEst}</span>
    </div>

    <dl class="structure-specs">
      <div class="structure-spec-row">
        <dt>${txt.structMethod}</dt>
        <dd>${spec.method[lang]}</dd>
      </div>
      <div class="structure-spec-row">
        <dt>${txt.structPlatforms}</dt>
        <dd>${spec.platforms[lang]}</dd>
      </div>
      <div class="structure-spec-row">
        <dt>${txt.structVertical}</dt>
        <dd>${spec.vertical[lang]}</dd>
      </div>
      <div class="structure-spec-row">
        <dt>${txt.structDepth}</dt>
        <dd>${spec.depthSummary[lang]}</dd>
      </div>
    </dl>

    <div class="structure-exits">
      <h3>${txt.structExits}</h3>
      <ul class="structure-exit-list">${exitsHtml}</ul>
    </div>

    <p class="station-note">${spec.note[lang]}</p>
  `;
}

function renderStructurePanel() {
  const container = document.getElementById('panel-structure');
  if (!container) return;
  const txt = t();
  const st = state.selectedStationId
    ? BRANCH_STATIONS.find((s) => s.id === state.selectedStationId)
    : null;
  const spec = st ? STATION_STRUCTURES[st.id] : null;

  if (!spec) {
    container.innerHTML = `
      <div class="structure-empty">
        <h3>${st ? `${st.name} · ${txt.structEmptyTitle}` : txt.structQuickHeading}</h3>
        <p>${st ? txt.structEmptyBody : txt.structOverviewBody}</p>
      </div>
      ${buildStructureQuickChipsHtml(null, Boolean(st))}
    `;
  } else {
    const conceptBadgeHtml = spec.isConcept
      ? `<span class="struct-concept-badge">${txt.structConceptBadge}</span>`
      : '';
    container.innerHTML = `
      <div class="structure-header">
        <div>
          <h2 class="structure-title">${st.name}</h2>
          <p class="structure-sub">M2 · ${st.seq} / ${BRANCH_STATIONS.length} · ${st.district[state.lang]}</p>
          ${conceptBadgeHtml}
        </div>
        <div class="structure-actions">
          <button type="button" id="btn-inspect-3d" class="btn btn--primary btn--small">${txt.structInspect3d}</button>
          <button type="button" id="btn-expand-structure" class="btn btn--secondary btn--small">${txt.structExpand}</button>
        </div>
      </div>
      ${buildStructureDetailsHtml(st.id)}
      ${buildStructureQuickChipsHtml(st.id)}
    `;

    document.getElementById('btn-inspect-3d')?.addEventListener('click', () => {
      set3DMode(true, st.id);
    });

    document.getElementById('btn-expand-structure')?.addEventListener('click', () => {
      openStructureModal(st.id);
    });
  }

  container.querySelectorAll('[data-structure-station]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectStation(btn.dataset.structureStation, true, 'structure');
    });
  });
}

function openStructureModal(stationId) {
  const modal = document.getElementById('structure-modal');
  const titleEl = document.getElementById('structure-modal-title');
  const subEl = document.getElementById('structure-modal-sub');
  const bodyEl = document.getElementById('structure-modal-body');
  const closeBtn = document.getElementById('btn-close-structure-modal');
  const st = BRANCH_STATIONS.find((s) => s.id === stationId);
  if (!modal || !st || !STATION_STRUCTURES[stationId]) return;

  state.signModalStationId = null;
  state.structureModalStationId = stationId;
  titleEl.textContent = st.name;
  subEl.textContent = `M2 · ${st.seq} / ${BRANCH_STATIONS.length} · ${st.district[state.lang]}`;
  bodyEl.innerHTML = buildStructureDetailsHtml(stationId);
  if (closeBtn) closeBtn.setAttribute('aria-label', t().structCloseModal);
  modal.hidden = false;
  closeBtn?.focus();
}

function openSignModal(stationId) {
  const modal = document.getElementById('structure-modal');
  const titleEl = document.getElementById('structure-modal-title');
  const subEl = document.getElementById('structure-modal-sub');
  const bodyEl = document.getElementById('structure-modal-body');
  const closeBtn = document.getElementById('btn-close-structure-modal');
  const st = BRANCH_STATIONS.find((s) => s.id === stationId);
  const exits = STATION_EXITS[stationId];
  if (!modal || !st || !exits) return;

  const txt = t();
  state.structureModalStationId = null;
  state.signModalStationId = stationId;
  titleEl.textContent = `${st.name} · ${txt.exitsSignHeading}`;
  subEl.textContent = `M2 · ${st.seq} / ${BRANCH_STATIONS.length} · ${txt.signModalSub}`;
  bodyEl.innerHTML = `
    <div class="sign-modal-wrap">
      <img class="sign-modal-img" src="./cikistabelalari/${st.id}.svg" alt="${escapeHtml(`${st.name} - M2 ${txt.exitsSignHeading}`)}" />
    </div>
  `;
  if (closeBtn) closeBtn.setAttribute('aria-label', txt.signCloseModal);
  modal.hidden = false;
  closeBtn?.focus();
}

function closeStructureModal(restoreFocus = true) {
  const modal = document.getElementById('structure-modal');
  if (!modal || modal.hidden) return;
  const wasSign = Boolean(state.signModalStationId);
  modal.hidden = true;
  state.structureModalStationId = null;
  state.signModalStationId = null;
  if (restoreFocus) {
    document.getElementById(wasSign ? 'btn-expand-sign' : 'btn-expand-structure')?.focus();
  }
}

/* ============================================================================
 * FULL-WIDTH 14-STATION INTERACTIVE ELEVATION GRAPH (18.92 km)
 * Solid continuous line: Actual İBB Project (Sanayi -> Çırçır, 0 - 8.20 km)
 * Dotted line: Vision Extension (Çırçır -> Kirazlı, 8.20 - 18.92 km)
 * ============================================================================ */
function renderFullElevationDock() {
  const body = document.getElementById('elev-dock-body');
  if (!body || !geometry) return;
  const txt = t();
  const dem = geometry.completeDemProfile;
  const ctrl = geometry.completeVerticalControl;
  const maxD = geometry.meta.totalWithVisionM;
  const dCircir = geometry.meta.circirDistFromSanayiM;

  const W = 1280;
  const H = 178;
  const padL = 42;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minE = -28;
  const maxE = 135;

  const xOf = (d) => +(padL + (d / maxD) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - (e - minE) / (maxE - minE)) * plotH).toFixed(1);

  const terrainLine = dem.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.distM)},${yOf(p.groundElevM)}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(maxD)},${padT + plotH} L${padL},${padT + plotH} Z`;

  // Split vertical control into Actual İBB solid continuous part (0..dCircir) & Vision dotted part (dCircir..maxD)
  const ibbNodes = ctrl.filter((c) => c.distM <= dCircir);
  const visionNodes = ctrl.filter((c) => c.distM >= dCircir);
  const ibbPath = ibbNodes.map((c, i) => `${i === 0 ? 'M' : 'L'}${xOf(c.distM)},${yOf(c.railElevM)}`).join(' ');
  const visionPath = visionNodes.map((c, i) => `${i === 0 ? 'M' : 'L'}${xOf(c.distM)},${yOf(c.railElevM)}`).join(' ');

  const epNode = ctrl.find((c) => c.id === 'east-portal');
  const wpNode = ctrl.find((c) => c.id === 'west-portal');
  const xEP = xOf(epNode.distM), yEP = yOf(epNode.railElevM);
  const xWP = xOf(wpNode.distM), yWP = yOf(wpNode.railElevM);
  const xCir = xOf(dCircir);

  // Interpolate terrain at a distance for Cendere piers
  const groundAt = (d) => {
    for (let i = 1; i < dem.length; i++) {
      if (dem[i].distM >= d) {
        const a = dem[i - 1], b = dem[i];
        const f = (d - a.distM) / Math.max(1, b.distM - a.distM);
        return a.groundElevM + (b.groundElevM - a.groundElevM) * f;
      }
    }
    return 15;
  };

  const pierP = [epNode.distM + 75, epNode.distM + 158, epNode.distM + 240]
    .map((d) => `<line x1="${xOf(d)}" y1="${yEP + 2}" x2="${xOf(d)}" y2="${yOf(groundAt(d))}" stroke="#78350F" stroke-width="2"/>`)
    .join('');

  // Station nodes interactive markup
  const stationDistById = Object.fromEntries(ctrl.map((c) => [c.id, c]));
  const stNodesSvg = BRANCH_STATIONS.map((st, idx) => {
    const node = stationDistById[st.id];
    if (!node) return '';
    const sx = xOf(node.distM);
    const sy = yOf(node.railElevM);
    const gy = yOf(st.groundElevM);
    const isSel = state.selectedStationId === st.id;
    const isViaduct = st.structure === 'viaduct';
    const isVision = st.status === 'vision';
    const anchor = idx === 0 ? 'start' : (idx === BRANCH_STATIONS.length - 1 ? 'end' : 'middle');
    const titleTip = `${st.name} · ${state.lang === 'tr' ? 'Zemin' : 'Ground'} ${st.groundElevM} m · ${state.lang === 'tr' ? 'Ray' : 'Rail'} ${st.railElevM > 0 ? '+' : ''}${st.railElevM} m (${st.depthM > 0 ? '+' : ''}${st.depthM} m)`;

    return `
      <g class="elev-station-hit" data-elev-station="${st.id}" role="button" tabindex="0" aria-label="${titleTip}">
        <title>${titleTip}</title>
        ${!isViaduct ? `<line x1="${sx}" y1="${gy}" x2="${sx}" y2="${sy}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 2"/>` : ''}
        <circle cx="${sx}" cy="${sy}" r="11" fill="transparent"/>
        <circle class="elev-node-ring" cx="${sx}" cy="${sy}" r="${isSel ? 5.5 : 4.2}" fill="${isSel ? '#0E1E36' : (isViaduct ? '#FEF3C7' : '#FFFFFF')}" stroke="${isViaduct ? '#78350F' : (isVision ? '#04783B' : '#059A4D')}" stroke-width="${isSel ? 2.8 : 2.2}" ${isVision && !isSel ? 'stroke-dasharray="2.5 1.8"' : ''}/>
        <text x="${sx}" y="${H - 15}" text-anchor="${anchor}" font-size="9.8" font-weight="${isSel ? '700' : '600'}" fill="${isSel ? '#04783B' : (isViaduct ? '#78350F' : '#0E1E36')}">${st.shortName}</text>
        <text x="${sx}" y="${H - 4}" text-anchor="${anchor}" font-size="8.2" fill="#475569" font-family="IBM Plex Mono, monospace">${(node.distM / 1000).toFixed(1)}k</text>
      </g>
    `;
  }).join('');

  // Key slope engineering annotations on the full-width graph
  const xSular = xOf(stationDistById['sular-idaresi'].distM);
  const xAlibey = xOf(stationDistById['alibeykoy-otogar'].distM);
  const xVval = xOf(stationDistById['vialand-valley'].distM);
  const xGop = xOf(stationDistById['gaziosmanpasa'].distM);
  const xAdapark = xOf(stationDistById['adapark'].distM);
  const xEsenler = xOf(stationDistById['esenler-belediye'].distM);
  const xCiftlik = xOf(stationDistById['bagcilar-ciftlik'].distM);
  const ibbKmStr = fmtKm(geometry.meta.totalBranchM);
  const visKmStr = fmtKm(geometry.meta.visionExtensionM);
  const viaSpanM = geometry.meta.viaductSpanM;

  const svg = `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.elevDockTitle}">
      <!-- Section background shading: İBB Project vs Vision Extension -->
      <rect x="${padL}" y="${padT}" width="${xCir - padL}" height="${plotH}" fill="#FFFFFF"/>
      <rect x="${xCir}" y="${padT}" width="${W - padR - xCir}" height="${plotH}" fill="#F4F9F6"/>

      <!-- Zone Header Labels -->
      <text x="${padL + 8}" y="14" font-size="10" font-weight="700" fill="#04783B">${state.lang === 'tr' ? `İBB PROJE KISMI · SANAYİ - ÇIRÇIR (${ibbKmStr} km · KESİNTİSİZ)` : `İBB PROJECT SECTION · SANAYİ - ÇIRÇIR (${ibbKmStr} km · SOLID)`}</text>
      <text x="${xCir + 10}" y="14" font-size="10" font-weight="700" fill="#0E1E36">${state.lang === 'tr' ? `VİZYON UZATMASI · ÇIRÇIR - KİRAZLI (${visKmStr} km · NOKTALI)` : `VISION EXTENSION · ÇIRÇIR - KİRAZLI (${visKmStr} km · DOTTED)`}</text>

      <!-- Horizontal Elevation Grid -->
      ${[-20, 0, 40, 80, 120]
        .map(
          (e) => `<g>
            <line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="${e === 0 ? '#94A3B8' : '#E2E8F0'}" stroke-width="1" ${e === 0 ? 'stroke-dasharray="4 3"' : ''}/>
            <text x="${padL - 6}" y="${yOf(e) + 3}" text-anchor="end" font-size="9" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text>
          </g>`
        )
        .join('')}

      <!-- Copernicus / EU-DEM Terrain -->
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.82"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.5"/>

      <!-- Boundary vertical divider at Çırçır -->
      <line x1="${xCir}" y1="${padT - 12}" x2="${xCir}" y2="${padT + plotH}" stroke="#0E1E36" stroke-width="1.3" stroke-dasharray="4 3"/>

      <!-- Cendere Viaduct piers & deck -->
      ${pierP}
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#78350F" stroke-width="7.5" stroke-linecap="butt"/>

      <!-- Actual İBB Project Rail Line: SOLID CONTINUOUS -->
      <path d="${ibbPath}" fill="none" stroke="#059A4D" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>

      <!-- Vision Extension Rail Line: DOTTED -->
      <path d="${visionPath}" fill="none" stroke="#059A4D" stroke-width="3.6" stroke-dasharray="2 6" stroke-linejoin="round" stroke-linecap="round"/>

      <!-- Engineering Grade & Valley Callouts -->
      <g font-size="8.6" font-weight="700">
        <rect x="${((xEP + xWP) / 2 - 36).toFixed(1)}" y="${(yEP - 20).toFixed(1)}" width="72" height="14" rx="3" fill="#FEF3C7" stroke="#F59E0B" stroke-width="0.9"/>
        <text x="${((xEP + xWP) / 2).toFixed(1)}" y="${(yEP - 10).toFixed(1)}" text-anchor="middle" fill="#78350F">${state.lang === 'tr' ? `Viyadük ${viaSpanM}m` : `Viaduct ${viaSpanM}m`}</text>

        <rect x="${((xSular + xAlibey) / 2 - 24).toFixed(1)}" y="${(yOf(22)).toFixed(1)}" width="48" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
        <text x="${((xSular + xAlibey) / 2).toFixed(1)}" y="${(yOf(22) + 10).toFixed(1)}" text-anchor="middle" fill="#04783B">-3.15%</text>

        <rect x="${((xAlibey + xCir) / 2 - 22).toFixed(1)}" y="${(yOf(-20)).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
        <text x="${((xAlibey + xCir) / 2 + 1).toFixed(1)}" y="${(yOf(-20) + 10).toFixed(1)}" text-anchor="middle" fill="#04783B">+3.69%</text>

        <rect x="${(xVval - 34).toFixed(1)}" y="${(yOf(56)).toFixed(1)}" width="70" height="14" rx="3" fill="#FFFFFF" stroke="#04783B" stroke-dasharray="3 2" stroke-width="0.9"/>
        <text x="${(xVval + 1).toFixed(1)}" y="${(yOf(56) + 10).toFixed(1)}" text-anchor="middle" fill="#0E1E36">${state.lang === 'tr' ? '33m vadi · 19m' : '33m val · 19m'}</text>

        <rect x="${((xVval + xGop) / 2 - 18).toFixed(1)}" y="${(yOf(20)).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
        <text x="${((xVval + xGop) / 2 + 5).toFixed(1)}" y="${(yOf(20) + 10).toFixed(1)}" text-anchor="middle" fill="#04783B">+3.65%</text>

        <rect x="${((xAdapark + xEsenler) / 2 - 23).toFixed(1)}" y="${(yOf(48)).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
        <text x="${((xAdapark + xEsenler) / 2).toFixed(1)}" y="${(yOf(48) + 10).toFixed(1)}" text-anchor="middle" fill="#04783B">-1.88%</text>

        <rect x="${((xEsenler + xCiftlik) / 2 - 23).toFixed(1)}" y="${(yOf(16)).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
        <text x="${((xEsenler + xCiftlik) / 2).toFixed(1)}" y="${(yOf(16) + 10).toFixed(1)}" text-anchor="middle" fill="#04783B">-1.36%</text>
      </g>

      <!-- Interactive 14 Station Markers -->
      ${stNodesSvg}
    </svg>
  `;

  body.innerHTML = svg;

  body.querySelectorAll('[data-elev-station]').forEach((el) => {
    const id = el.dataset.elevStation;
    el.addEventListener('click', () => selectStation(id, true));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStation(id, true);
      }
    });
  });
}

/* ============================================================================
 * RIGHT DRAWER ZOOMED CORRIDOR PROFILES (Sular-Alibeyköy, Vialand-Kirazlı, Cendere)
 * ============================================================================ */
function buildCendereProfileSvg(txt) {
  const profile = geometry.cendereProfile;
  const markers = geometry.meta.corridorMarkers;
  const vcById = Object.fromEntries(geometry.verticalControl.map((n) => [n.id, n]));
  const W = 310, H = 186, padL = 32, padR = 12, padT = 18, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const maxD = markers.hamidiyeM, maxElev = 120;

  const xOf = (d) => +(padL + (d / maxD) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - e / maxElev) * plotH).toFixed(1);

  const terrainLine = profile.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.distM)},${yOf(p.groundElevM)}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(maxD)},${padT + plotH} L${padL},${padT + plotH} Z`;

  const epElev = vcById['east-portal']?.railElevM ?? 28;
  const atlasElev = vcById['atlas-vadi']?.railElevM ?? 28;
  const wpElev = vcById['west-portal']?.railElevM ?? 28;

  const xSey = xOf(0), ySey = yOf(60);
  const xEP = xOf(markers.eastPortalM), yEP = yOf(epElev);
  const xAtlas = xOf(markers.atlasM), yAtlas = yOf(atlasElev);
  const xWP = xOf(markers.westPortalM), yWP = yOf(wpElev);
  const xHam = xOf(markers.hamidiyeM), yHam = yOf(58);

  const span = Math.max(100, markers.westPortalM - markers.eastPortalM);
  const pierDists = [0.22, 0.5, 0.78].map((f) => markers.eastPortalM + span * f);
  const interpGround = (d) => {
    for (let i = 1; i < profile.length; i++) {
      if (profile[i].distM >= d) {
        const p0 = profile[i - 1], p1 = profile[i];
        const f = (d - p0.distM) / Math.max(1, p1.distM - p0.distM);
        return p0.groundElevM + (p1.groundElevM - p0.groundElevM) * f;
      }
    }
    return 15;
  };

  const piersSvg = pierDists
    .map((d) => `<line x1="${xOf(d)}" y1="${yEP + 2}" x2="${xOf(d)}" y2="${yOf(interpGround(d))}" stroke="#78350F" stroke-width="2.2"/>`)
    .join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileTitle}">
      ${[0, 40, 80, 120]
        .map((e) => `<g><line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="#E2E8F0" stroke-width="1"/><text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="9" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text></g>`)
        .join('')}
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.6"/>
      ${piersSvg}
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#78350F" stroke-width="7" stroke-linecap="butt"/>
      <path d="M${xSey},${ySey} L${xEP},${yEP} L${xWP},${yWP} L${xHam},${yHam}" fill="none" stroke="#059A4D" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="${xEP}" cy="${yEP}" r="3.5" fill="#FEF3C7" stroke="#0E1E36" stroke-width="1.5"/>
      <circle cx="${xWP}" cy="${yWP}" r="3.5" fill="#FEF3C7" stroke="#0E1E36" stroke-width="1.5"/>
      <circle cx="${xSey}" cy="${ySey}" r="4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.2"/>
      <circle cx="${xAtlas}" cy="${yAtlas}" r="4.5" fill="#FEF3C7" stroke="#78350F" stroke-width="2.2"/>
      <circle cx="${xHam}" cy="${yHam}" r="4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.2"/>
      <text x="${xSey}" y="${H - 14}" text-anchor="start" font-size="9.5" font-weight="700" fill="#0E1E36">Seyrantepe</text>
      <rect x="${(xAtlas - 32).toFixed(1)}" y="${(yAtlas - 23).toFixed(1)}" width="64" height="14" rx="3" fill="#FEF3C7" stroke="#F59E0B" stroke-width="0.9"/>
      <text x="${xAtlas}" y="${yAtlas - 13}" text-anchor="middle" font-size="9.2" font-weight="700" fill="#78350F">Atlas-Vadi</text>
      <text x="${xHam}" y="${H - 14}" text-anchor="end" font-size="9.5" font-weight="700" fill="#0E1E36">Hamidiye</text>
      <text x="${(xEP + xWP) / 2}" y="${H - 14}" text-anchor="middle" font-size="9" font-weight="600" fill="#78350F">Cendere (9.5 m)</text>
    </svg>
  `;
}

function buildSularAlibeykoyProfileSvg(txt) {
  const full = geometry.fullProfile;
  const vc = Object.fromEntries(geometry.verticalControl.map((n) => [n.id, n]));
  const dSul = vc['sular-idaresi'].distM;
  const dGul = vc['gully-underpass'].distM;
  const dAli = vc['alibeykoy-otogar'].distM;
  const dStr = vc['alibeykoy-stream'].distM;
  const dCir = vc['circir'].distM;
  const startD = dSul, endD = dCir;
  const seg = full.filter((p) => p.distM >= startD - 60 && p.distM <= endD + 60);
  const W = 310, H = 196, padL = 34, padR = 12, padT = 16, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const minElev = -30, maxElev = 100;

  const xOf = (d) => +(padL + ((d - startD) / (endD - startD)) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - (e - minElev) / (maxElev - minElev)) * plotH).toFixed(1);

  const terrainPts = seg.map((p) => [xOf(Math.max(startD, Math.min(endD, p.distM))), yOf(p.groundElevM)]);
  const terrainLine = terrainPts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(endD)},${padT + plotH} L${padL},${padT + plotH} Z`;

  const xSul = xOf(dSul), ySul = yOf(32), ySulG = yOf(86);
  const xGul = xOf(dGul), yGul = yOf(-9);
  const xAli = xOf(dAli), yAli = yOf(-14), yAliG = yOf(15);
  const xStr = xOf(dStr), yStr = yOf(-15);
  const xCir = xOf(dCir), yCir = yOf(22), yCirG = yOf(84);

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileSularTitle}">
      ${[-20, 0, 40, 80]
        .map((e) => `<g><line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="${e === 0 ? '#94A3B8' : '#E2E8F0'}" stroke-width="1" ${e === 0 ? 'stroke-dasharray="3 3"' : ''}/><text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="8.8" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text></g>`)
        .join('')}
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.6"/>
      <line x1="${xSul}" y1="${ySulG}" x2="${xSul}" y2="${ySul}" stroke="#0E1E36" stroke-width="2" stroke-dasharray="2 2"/>
      <line x1="${xAli}" y1="${yAliG}" x2="${xAli}" y2="${yAli}" stroke="#0E1E36" stroke-width="2" stroke-dasharray="2 2"/>
      <line x1="${xCir}" y1="${yCirG}" x2="${xCir}" y2="${yCir}" stroke="#0E1E36" stroke-width="2" stroke-dasharray="2 2"/>
      <path d="M${xSul},${ySul} L${xGul},${yGul} L${xAli},${yAli} L${xStr},${yStr} L${xCir},${yCir}" fill="none" stroke="#059A4D" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="${xSul}" cy="${ySul}" r="4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.4"/>
      <circle cx="${xAli}" cy="${yAli}" r="4.2" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.4"/>
      <circle cx="${xCir}" cy="${yCir}" r="4.2" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.4"/>
      <rect x="${(xSul + 4).toFixed(1)}" y="${(ySulG + 10).toFixed(1)}" width="44" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.9"/>
      <text x="${(xSul + 26).toFixed(1)}" y="${(ySulG + 20).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0E1E36">-54 m</text>
      <rect x="${((xSul + xGul) / 2 - 22).toFixed(1)}" y="${((ySul + yGul) / 2 - 19).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xSul + xGul) / 2 + 1).toFixed(1)}" y="${((ySul + yGul) / 2 - 9).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">-3.15%</text>
      <rect x="${(xAli - 23).toFixed(1)}" y="${(yAliG - 20).toFixed(1)}" width="46" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.9"/>
      <text x="${xAli}" y="${(yAliG - 10).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0E1E36">-29 m</text>
      <rect x="${((xStr + xCir) / 2 - 22).toFixed(1)}" y="${((yStr + yCir) / 2 + 5).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xStr + xCir) / 2 + 1).toFixed(1)}" y="${((yStr + yCir) / 2 + 15).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#04783B">+3.69%</text>
      <text x="${xSul}" y="${H - 14}" text-anchor="start" font-size="8.8" font-weight="700" fill="#0E1E36">Sular (86m)</text>
      <text x="${xAli}" y="${H - 14}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0E1E36">Alibeyköy (15m)</text>
      <text x="${xCir}" y="${H - 14}" text-anchor="end" font-size="8.8" font-weight="700" fill="#0E1E36">Çırçır (84m)</text>
    </svg>
  `;
}

function buildVisionProfileSvg(txt) {
  const dem = geometry.completeDemProfile;
  const ctrl = geometry.completeVerticalControl;
  const startD = geometry.meta.circirDistFromSanayiM;
  const endD = geometry.meta.totalWithVisionM;
  const seg = dem.filter((p) => p.distM >= startD - 120 && p.distM <= endD + 120);
  const visNodes = ctrl.filter((c) => c.distM >= startD);

  const W = 310, H = 196, padL = 34, padR = 12, padT = 16, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const minElev = 0, maxElev = 135;

  const xOf = (d) => +(padL + ((d - startD) / (endD - startD)) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - (e - minElev) / (maxElev - minElev)) * plotH).toFixed(1);

  const terrainLine = seg.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(Math.max(startD, Math.min(endD, p.distM)))},${yOf(p.groundElevM)}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(endD)},${padT + plotH} L${padL},${padT + plotH} Z`;
  const railDotted = visNodes.map((c, i) => `${i === 0 ? 'M' : 'L'}${xOf(c.distM)},${yOf(c.railElevM)}`).join(' ');

  const byId = Object.fromEntries(visNodes.map((n) => [n.id, n]));
  const xCir = xOf(byId['circir'].distM), yCir = yOf(byId['circir'].railElevM);
  const xVia = xOf(byId['vialand'].distM), yVia = yOf(byId['vialand'].railElevM);
  const xVval = xOf(byId['vialand-valley'].distM);
  const xGop = xOf(byId['gaziosmanpasa'].distM), yGop = yOf(byId['gaziosmanpasa'].railElevM);
  const xAda = xOf(byId['adapark'].distM), yAda = yOf(byId['adapark'].railElevM);
  const xEse = xOf(byId['esenler-belediye'].distM), yEse = yOf(byId['esenler-belediye'].railElevM);
  const xCif = xOf(byId['bagcilar-ciftlik'].distM), yCif = yOf(byId['bagcilar-ciftlik'].railElevM);
  const xKir = xOf(byId['kirazli'].distM), yKir = yOf(byId['kirazli'].railElevM);

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileVisionTitle}">
      ${[0, 40, 80, 120]
        .map((e) => `<g><line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="#E2E8F0" stroke-width="1"/><text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="8.8" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text></g>`)
        .join('')}
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.6"/>

      <!-- Dotted Vision Extension Rail Alignment -->
      <path d="${railDotted}" fill="none" stroke="#059A4D" stroke-width="3.4" stroke-dasharray="2 5.5" stroke-linecap="round" stroke-linejoin="round"/>

      ${[
        [xCir, yCir], [xVia, yVia], [xGop, yGop],
        [xOf(byId['bosna-cukurcesme'].distM), yOf(byId['bosna-cukurcesme'].railElevM)],
        [xAda, yAda], [xEse, yEse], [xCif, yCif], [xKir, yKir]
      ]
        .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#FFFFFF" stroke="#04783B" stroke-width="2"/>`)
        .join('')}

      <rect x="${(xVval - 22).toFixed(1)}" y="${(yOf(56)).toFixed(1)}" width="52" height="14" rx="3" fill="#FFFFFF" stroke="#04783B" stroke-dasharray="3 2" stroke-width="0.9"/>
      <text x="${(xVval + 4).toFixed(1)}" y="${(yOf(56) + 10).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" fill="#0E1E36">33m vadi</text>

      <rect x="${((xVval + xGop) / 2 - 14).toFixed(1)}" y="${(yOf(26)).toFixed(1)}" width="44" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xVval + xGop) / 2 + 8).toFixed(1)}" y="${(yOf(26) + 10).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#04783B">+3.65%</text>

      <rect x="${((xAda + xEse) / 2 - 22).toFixed(1)}" y="${(yOf(44)).toFixed(1)}" width="44" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xAda + xEse) / 2).toFixed(1)}" y="${(yOf(44) + 10).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#04783B">-1.88%</text>

      <text x="${xCir}" y="${H - 14}" text-anchor="start" font-size="8.5" font-weight="700" fill="#0E1E36">Çırçır</text>
      <text x="${xGop}" y="${H - 14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">GOP</text>
      <text x="${xAda}" y="${H - 14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">Adapark</text>
      <text x="${xKir}" y="${H - 14}" text-anchor="end" font-size="8.5" font-weight="700" fill="#0E1E36">Kirazlı</text>
    </svg>
  `;
}

function renderViaductProfilePanel() {
  const container = document.getElementById('panel-viaduct');
  const txt = t();
  const mode = state.profileMode;
  const engS = geometry.meta.sularAlibeykoyEngineering;
  const engV = geometry.meta.visionEngineering;

  const title = mode === 'sular' ? txt.profileSularTitle : (mode === 'vision' ? txt.profileVisionTitle : txt.profileTitle);
  const subtitle = mode === 'sular' ? txt.profileSularSubtitle : (mode === 'vision' ? txt.profileVisionSubtitle : txt.profileSubtitle);
  const source = mode === 'sular' ? txt.profileSularSource : (mode === 'vision' ? txt.profileVisionSource : txt.profileSource);
  const svg = mode === 'sular' ? buildSularAlibeykoyProfileSvg(txt) : (mode === 'vision' ? buildVisionProfileSvg(txt) : buildCendereProfileSvg(txt));
  const zoomBtnLabel = mode === 'sular' ? txt.profileZoomSularBtn : (mode === 'vision' ? txt.profileZoomVisionBtn : txt.profileZoomBtn);

  let kpiHtml = '';
  if (mode === 'sular' && engS) {
    kpiHtml = `<div class="profile-kpis">
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Zemin / Ray farkı' : 'Ground / Rail'}</span><strong>${engS.surfaceDropM} m → ${engS.railDropM} m</strong></div>
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Pik TBM eğimi' : 'Peak grade'}</span><strong>${engS.peakDescentGradePct}% / 4%</strong></div>
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Vadi örtüsü' : 'Valley cover'}</span><strong>${engS.gullyCoverM} m / ${engS.streamCoverM} m</strong></div>
    </div>`;
  } else if (mode === 'vision' && engV) {
    kpiHtml = `<div class="profile-kpis">
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Vialand vadisi' : 'Vialand valley'}</span><strong>${engV.vialandValleyFloorM} m (${engV.vialandValleyCoverM} m)</strong></div>
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'GOP tırmanışı' : 'GOP climb'}</span><strong>+${engV.vialandGopClimbGradePct}% / 4%</strong></div>
      <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Adapark inişi' : 'Adapark drop'}</span><strong>${engV.adaparkEsenlerGradePct}%</strong></div>
    </div>`;
  }

  container.innerHTML = `
    <div class="profile-mode-bar" role="group" aria-label="${txt.tabViaduct}">
      <button type="button" class="profile-mode-btn ${mode === 'sular' ? 'is-active' : ''}" data-profile-mode="sular">${txt.profileModeSular}</button>
      <button type="button" class="profile-mode-btn ${mode === 'vision' ? 'is-active' : ''}" data-profile-mode="vision">${txt.profileModeVision}</button>
      <button type="button" class="profile-mode-btn ${mode === 'cendere' ? 'is-active' : ''}" data-profile-mode="cendere">${txt.profileModeCendere}</button>
    </div>
    <div>
      <h2 class="profile-title">${title}</h2>
      <p class="profile-subtitle">${subtitle}</p>
    </div>
    <div class="profile-svg-wrap">${svg}</div>
    ${kpiHtml}
    <div class="legend-block" style="border-top:0;padding-top:0;">
      <div class="legend-item">
        <span class="elev-swatch elev-swatch--solid" aria-hidden="true"></span>
        <span>${txt.profileIbbSolid}</span>
      </div>
      <div class="legend-item">
        <span class="elev-swatch elev-swatch--dotted" aria-hidden="true"></span>
        <span>${txt.profileVisionDotted}</span>
      </div>
      <div class="legend-item">
        <span class="swatch swatch--viaduct" aria-hidden="true"></span>
        <span>${txt.profileViaduct} (${geometry.meta.viaductSpanM} m)</span>
      </div>
    </div>
    <p class="profile-source">${source}</p>
    <button type="button" id="btn-open-wide-elev" class="btn btn--primary">${txt.openWideGraphBtn}</button>
    <button type="button" id="btn-profile-zoom" class="btn btn--secondary">${zoomBtnLabel}</button>
  `;

  container.querySelectorAll('[data-profile-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profileMode = btn.dataset.profileMode;
      renderViaductProfilePanel();
    });
  });

  document.getElementById('btn-open-wide-elev')?.addEventListener('click', () => setElevDockOpen(true));
  document.getElementById('btn-profile-zoom')?.addEventListener('click', () => {
    if (state.profileMode === 'sular') focusSularAlibeykoyOnMap();
    else if (state.profileMode === 'vision') focusVisionOnMap();
    else focusViaductOnMap();
  });
}

function setElevDockOpen(isOpen) {
  state.elevDockOpen = isOpen;
  const dock = document.getElementById('elevation-dock');
  const btn = document.getElementById('btn-elev-graph');
  dock.hidden = !isOpen;
  btn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) renderFullElevationDock();
  setTimeout(() => {
    if (map) map.invalidateSize();
    if (controller3D && state.is3DMode) controller3D.resize();
  }, 40);
}

async function set3DMode(enabled, focusStationId = null) {
  const wrap = document.getElementById('map-3d-wrap');
  const btn = document.getElementById('btn-toggle-3d');
  const loading = document.getElementById('map-3d-loading');
  const errEl = document.getElementById('map-3d-error');
  const txt = t();

  state.is3DMode = enabled;
  btn.setAttribute('aria-pressed', String(enabled));
  btn.classList.toggle('is-active', enabled);
  btn.textContent = enabled ? txt.map2dBtn : txt.map3dBtn;

  if (!enabled) {
    if (controller3D) controller3D.stopOrbit();
    wrap.hidden = true;
    errEl.hidden = true;
    loading.hidden = true;
    setTimeout(() => map && map.invalidateSize(), 40);
    return;
  }

  wrap.hidden = false;
  errEl.hidden = true;

  if (!controller3D) {
    loading.hidden = false;
    controller3D = new Corridor3DController({
      container: document.getElementById('map-3d'),
      geometry,
      stations: BRANCH_STATIONS,
      onSelectStation: (id) => selectStation(id, true),
      onOrbitChange: (active) => {
        const orbitBtn = document.getElementById('btn-3d-orbit');
        if (!orbitBtn) return;
        orbitBtn.classList.toggle('is-active', active);
        orbitBtn.setAttribute('aria-pressed', String(active));
        orbitBtn.textContent = active ? t().map3dPauseOrbit : t().map3dOrbit;
      },
      getLang: () => state.lang,
      getState: () => state
    });
    try {
      await controller3D.init();
    } catch (err) {
      loading.hidden = true;
      document.getElementById('map-3d-error-text').textContent = `${txt.map3dError} (${err.message})`;
      errEl.hidden = false;
      controller3D = null;
      return;
    }
    loading.hidden = true;
  }

  if (!state.is3DMode) return;
  controller3D.resize();
  controller3D.setBasemap(state.basemap);
  controller3D.setXrayEnabled(state.xray3D);
  controller3D.syncLayers();

  const targetId = focusStationId || state.selectedStationId;
  if (targetId) {
    controller3D.selectStation(targetId, true);
  } else {
    controller3D.fitCorridor();
  }
}

function setDrawerOpen(isOpen) {
  const drawer = document.getElementById('inspector-drawer');
  const reopen = document.getElementById('btn-open-drawer');
  drawer.hidden = !isOpen;
  reopen.hidden = isOpen;
}

function switchTab(tab) {
  state.activeTab = tab;
  const tabs = [
    ['station', 'tab-station', 'panel-station'],
    ['structure', 'tab-structure', 'panel-structure'],
    ['viaduct', 'tab-viaduct', 'panel-viaduct']
  ];
  tabs.forEach(([key, tabId, panelId]) => {
    const isActive = tab === key;
    const tabEl = document.getElementById(tabId);
    const panelEl = document.getElementById(panelId);
    if (tabEl) {
      tabEl.classList.toggle('is-active', isActive);
      tabEl.setAttribute('aria-selected', String(isActive));
    }
    if (panelEl) {
      panelEl.hidden = !isActive;
    }
  });
  if (tab === 'structure') renderStructurePanel();
}

function selectStation(stationId, flyTo = true, targetTab = null) {
  state.selectedStationId = stationId;
  setDrawerOpen(true);
  const nextTab = targetTab || (state.activeTab === 'structure' ? 'structure' : 'station');
  switchTab(nextTab);
  renderStationPanel();
  renderStructurePanel();
  renderStripDiagram();
  if (state.elevDockOpen) renderFullElevationDock();

  BRANCH_STATIONS.forEach((st) => {
    const marker = stationMarkerMap.get(st.id);
    if (marker) {
      const selected = st.id === stationId;
      marker.setIcon(createStationIcon(st, selected));
      marker.setZIndexOffset(selected ? 600 : 450);
    }
  });

  renderMapExits();
  renderMapStationLabels();

  if (controller3D && state.is3DMode) {
    controller3D.selectStation(stationId, flyTo);
  } else if (controller3D) {
    controller3D.selectStation(stationId, false);
  }

  if (flyTo && !state.is3DMode) {
    const st = BRANCH_STATIONS.find((s) => s.id === stationId);
    if (st) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetZoom = st.structure === 'viaduct' ? 16 : 15;
      map.flyTo([st.lat, st.lon], Math.max(map.getZoom(), targetZoom), {
        animate: !reduceMotion,
        duration: 0.55
      });
    }
  }
}

function focusViaductOnMap() {
  if (state.is3DMode && controller3D) {
    controller3D.selectStation('atlas-vadi', true);
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds(geometry.tracks.m2ExtViaduct);
  map.fitBounds(bounds.pad(0.45), { animate: !reduceMotion, maxZoom: 16 });
}

function focusSularAlibeykoyOnMap() {
  if (state.is3DMode && controller3D) {
    controller3D.selectStation('alibeykoy-otogar', true);
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds([
    [41.086126, 28.967900],
    [41.088773, 28.945703],
    [41.080085, 28.935250]
  ]);
  const isDesktop = window.innerWidth > 960;
  map.fitBounds(bounds, {
    paddingTopLeft: isDesktop ? [290, 60] : [24, 60],
    paddingBottomRight: isDesktop ? [370, 60] : [24, 60],
    animate: !reduceMotion,
    maxZoom: 15
  });
}

function focusVisionOnMap() {
  if (state.is3DMode && controller3D) {
    controller3D.fitCorridor();
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds(geometry.tracks.m2VisionExt);
  const isDesktop = window.innerWidth > 960;
  map.fitBounds(bounds, {
    paddingTopLeft: isDesktop ? [290, 50] : [24, 50],
    paddingBottomRight: isDesktop ? [370, 50] : [24, 50],
    animate: !reduceMotion,
    maxZoom: 14
  });
}

function openProfile(mode = 'cendere', zoomMap = true) {
  state.profileMode = mode;
  setDrawerOpen(true);
  switchTab('viaduct');
  renderViaductProfilePanel();
  if (zoomMap) {
    if (mode === 'sular') focusSularAlibeykoyOnMap();
    else if (mode === 'vision') focusVisionOnMap();
    else focusViaductOnMap();
  }
}

function fitEntireRoute() {
  if (state.is3DMode && controller3D) {
    controller3D.fitCorridor();
    return;
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds([
    ...geometry.tracks.m2BranchExisting,
    ...geometry.tracks.m2ExtFull,
    ...geometry.tracks.m2VisionExt
  ]);
  const isDesktop = window.innerWidth > 960;
  map.fitBounds(bounds, {
    paddingTopLeft: isDesktop ? [345, 36] : [24, 36],
    paddingBottomRight: isDesktop ? [370, 36] : [24, 36],
    animate: !reduceMotion
  });
}

function applyTranslations() {
  const txt = t();
  document.documentElement.lang = state.lang;
  document.title = txt.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof txt[key] === 'string') {
      el.textContent = txt[key];
    }
  });

  document.getElementById('btn-lang').textContent = txt.langSwitch;
  document.getElementById('btn-toggle-3d').textContent = state.is3DMode ? txt.map2dBtn : txt.map3dBtn;
  const orbitBtn = document.getElementById('btn-3d-orbit');
  if (orbitBtn) {
    const isOrbit = orbitBtn.getAttribute('aria-pressed') === 'true';
    orbitBtn.textContent = isOrbit ? txt.map3dPauseOrbit : txt.map3dOrbit;
  }
  document.getElementById('btn-close-drawer').setAttribute('aria-label', txt.closePanel);
  document.getElementById('btn-close-elev').setAttribute('aria-label', txt.elevDockClose);
  document.getElementById('btn-close-structure-modal').setAttribute('aria-label', state.signModalStationId ? txt.signCloseModal : txt.structCloseModal);
  document.getElementById('btn-toggle-controls').setAttribute('aria-label', txt.expandControls);

  const summary = document.getElementById('route-summary');
  if (geometry && summary) {
    summary.textContent = txt.routeSummary(
      BRANCH_STATIONS.length,
      fmtKm(geometry.meta.totalWithVisionM),
      fmtKm(geometry.meta.totalBranchM),
      fmtKm(geometry.meta.visionExtensionM)
    );
  }

  if (geometry) {
    renderMapLayers();
    renderStripDiagram();
    renderStationPanel();
    renderStructurePanel();
    renderViaductProfilePanel();
    if (state.elevDockOpen) renderFullElevationDock();
    if (state.structureModalStationId) openStructureModal(state.structureModalStationId);
    if (state.signModalStationId) openSignModal(state.signModalStationId);
  }
}

function wireEvents() {
  document.getElementById('btn-fit-route').addEventListener('click', fitEntireRoute);
  document.getElementById('btn-toggle-3d').addEventListener('click', () => set3DMode(!state.is3DMode));
  document.getElementById('btn-3d-back-2d').addEventListener('click', () => set3DMode(false));
  document.getElementById('btn-exit-3d-error').addEventListener('click', () => set3DMode(false));

  document.getElementById('btn-3d-xray').addEventListener('click', (e) => {
    state.xray3D = !state.xray3D;
    const btn = e.currentTarget;
    btn.classList.toggle('is-active', state.xray3D);
    btn.setAttribute('aria-pressed', String(state.xray3D));
    if (controller3D) controller3D.setXrayEnabled(state.xray3D);
  });

  document.getElementById('btn-3d-orbit').addEventListener('click', (e) => {
    if (!controller3D) return;
    const active = controller3D.toggleOrbit();
    const btn = e.currentTarget;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = active ? t().map3dPauseOrbit : t().map3dOrbit;
  });

  document.getElementById('btn-3d-corridor').addEventListener('click', () => {
    if (controller3D) controller3D.fitCorridor();
  });

  document.getElementById('btn-elev-graph').addEventListener('click', () => setElevDockOpen(!state.elevDockOpen));
  document.getElementById('btn-close-elev').addEventListener('click', () => setElevDockOpen(false));
  document.getElementById('btn-viaduct-focus').addEventListener('click', () => openProfile('cendere', true));

  document.getElementById('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    applyTranslations();
  });

  document.getElementById('btn-retry-tiles').addEventListener('click', () => {
    setBasemap(state.basemap === 'satellite' ? 'osm' : 'satellite');
  });

  document.querySelectorAll('.seg-btn[data-basemap]').forEach((btn) => {
    btn.addEventListener('click', () => setBasemap(btn.dataset.basemap));
  });

  document.getElementById('chk-context').addEventListener('change', (e) => {
    state.showContext = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById('chk-viaduct').addEventListener('change', (e) => {
    state.showViaduct = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById('chk-labels').addEventListener('change', (e) => {
    state.showLabels = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById('chk-exits').addEventListener('change', (e) => {
    state.showExits = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById('btn-toggle-controls').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const panel = btn.closest('.controls-panel');
    const body = document.getElementById('controls-body');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
    panel.classList.toggle('is-collapsed', expanded);
  });

  document.getElementById('tab-station').addEventListener('click', () => switchTab('station'));
  document.getElementById('tab-structure').addEventListener('click', () => switchTab('structure'));
  document.getElementById('tab-viaduct').addEventListener('click', () => switchTab('viaduct'));
  document.getElementById('btn-close-drawer').addEventListener('click', () => setDrawerOpen(false));
  document.getElementById('btn-open-drawer').addEventListener('click', () => setDrawerOpen(true));
  document.getElementById('btn-close-structure-modal').addEventListener('click', () => closeStructureModal(true));
  document.querySelectorAll('[data-close-structure-modal]').forEach((el) => {
    el.addEventListener('click', () => closeStructureModal(true));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.structureModalStationId || state.signModalStationId) {
        closeStructureModal(true);
      } else if (state.elevDockOpen) {
        setElevDockOpen(false);
        document.getElementById('btn-elev-graph').focus();
      } else {
        const drawer = document.getElementById('inspector-drawer');
        if (!drawer.hidden) {
          setDrawerOpen(false);
          document.getElementById('btn-open-drawer').focus();
        }
      }
    }
  });

  const svgBtn = document.getElementById('btn-export-svg');
  svgBtn.addEventListener('click', async () => {
    svgBtn.disabled = true;
    showInfoBanner(t().exportingSvg, 8000);
    try {
      const result = await exportMapSVG({
        map,
        geometry,
        stations: BRANCH_STATIONS,
        contextStations: CONTEXT_STATIONS,
        state,
        t: t()
      });
      showInfoBanner(result.tilesFallback ? t().exportSvgFallback : t().exportedSvg);
    } finally {
      svgBtn.disabled = false;
    }
  });
}

async function init() {
  try {
    const resp = await fetch('./data/geometry.json');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    geometry = await resp.json();
  } catch (err) {
    document.getElementById('map-loading').hidden = true;
    const errEl = document.getElementById('map-error');
    document.getElementById('map-error-text').textContent = `Geometri verisi yüklenemedi: ${err.message}`;
    errEl.hidden = false;
    return;
  }

  map = L.map('map', {
    zoomControl: false,
    preferCanvas: false,
    center: [41.078, 28.925],
    zoom: 12
  });

  L.control.zoom({ position: 'bottomleft' }).addTo(map);
  L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 140 }).addTo(map);

  layers.context = L.layerGroup();
  layers.route = L.layerGroup().addTo(map);
  layers.viaduct = L.layerGroup();
  layers.viaductBadge = L.layerGroup();
  layers.exits = L.layerGroup();
  layers.stations = L.layerGroup().addTo(map);
  layers.labels = L.layerGroup();

  map.on('zoomend', () => {
    renderMapStationLabels();
    syncLayerVisibility();
  });

  let resizeLabelTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeLabelTimer);
    resizeLabelTimer = setTimeout(() => {
      renderMapStationLabels();
      if (controller3D && state.is3DMode) controller3D.resize();
    }, 120);
  });

  setBasemap('osm');
  applyTranslations();
  wireEvents();
  fitEntireRoute();
  renderMapStationLabels();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderMapStationLabels());
  }

  if (window.innerWidth <= 600) {
    const ctrlBtn = document.getElementById('btn-toggle-controls');
    ctrlBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('controls-body').hidden = true;
    ctrlBtn.closest('.controls-panel').classList.add('is-collapsed');
    setDrawerOpen(false);
  }
}

window.addEventListener('DOMContentLoaded', init);
