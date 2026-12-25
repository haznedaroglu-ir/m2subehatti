import { UI_TEXT, BRANCH_STATIONS, CONTEXT_STATIONS } from './data/stations.js';
import { exportMapPNG, exportMapSVG } from './export.js';

const BASEMAPS = {
  osm: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      maxZoom: 19,
      crossOrigin: 'anonymous',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
  },
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    options: {
      maxZoom: 19,
      subdomains: 'abcd',
      crossOrigin: 'anonymous',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO'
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
  showContext: true,
  showViaduct: true,
  showLabels: true,
  tileErrors: 0
};

let map = null;
let geometry = null;
let tileLayer = null;
const layers = {
  context: null,
  route: null,
  viaduct: null,
  viaductBadge: null,
  stations: null,
  labels: null
};
const stationMarkerMap = new Map();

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
  const fillColor = isSelected ? '#0E1E36' : '#FFFFFF';
  return L.divIcon({
    className: 'station-icon-wrap',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<button type="button" class="map-station-btn" aria-label="${station.name}" style="width:${size}px;height:${size}px;border-radius:50%;background:${fillColor};border:4px solid ${borderColor};box-shadow:${ring};padding:0;display:block;"></button>`
  });
}

function bearingDeg(p1, p2) {
  const dLat = p2[0] - p1[0];
  const dLon = (p2[1] - p1[1]) * Math.cos((p1[0] * Math.PI) / 180);
  return (Math.atan2(dLon, dLat) * 180) / Math.PI;
}

function addViaductPierTicks(coords, targetGroup) {
  // Draw perpendicular structural deck ticks in geographic meters (~22m wide, every ~42m)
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
        {
          color: '#78350F',
          weight: 2.2,
          opacity: 0.9,
          interactive: false
        }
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

  if (tileLayer) {
    map.removeLayer(tileLayer);
  }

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

  // 1. Context existing lines (M2 main trunk, M7, T5, F3)
  const addContextLine = (coords, color, weight, name) => {
    L.polyline(coords, { color: '#FFFFFF', weight: weight + 3, opacity: 0.85, interactive: false }).addTo(layers.context);
    L.polyline(coords, { color, weight, opacity: 0.78 })
      .bindTooltip(name, { sticky: true, className: 'metro-station-tooltip metro-station-tooltip--context' })
      .addTo(layers.context);
  };

  addContextLine(geometry.tracks.m2Trunk, c.M2, 4, 'M2 Yenikapı - Hacıosman');
  addContextLine(geometry.tracks.m7, c.M7, 4.5, 'M7 Yıldız - Mahmutbey');
  addContextLine(geometry.tracks.t5, c.T5, 3.8, 'T5 Eminönü - Alibeyköy Cep Otogarı');
  addContextLine(geometry.tracks.f3, c.F3, 3.4, 'F3 Seyrantepe - Vadistanbul');

  CONTEXT_STATIONS.forEach((st) => {
    const color = c[st.line] || '#475569';
    const dot = L.circleMarker([st.lat, st.lon], {
      radius: 4.5,
      color,
      weight: 2.5,
      fillColor: '#FFFFFF',
      fillOpacity: 1
    }).addTo(layers.context);
    dot.bindTooltip(`${st.line} · ${st.name}`, {
      direction: 'top',
      offset: [0, -6],
      className: 'metro-station-tooltip metro-station-tooltip--context'
    });
  });

  // 2. Primary M2 Branch (Existing Sanayi - Seyrantepe + Solid M2 Green Extension to Çırçır)
  L.polyline(geometry.tracks.m2BranchExisting, { color: '#FFFFFF', weight: 10.5, opacity: 0.95, interactive: false }).addTo(layers.route);
  L.polyline(geometry.tracks.m2BranchExisting, { color: c.M2, weight: 6.2, opacity: 1 }).addTo(layers.route);

  L.polyline(geometry.tracks.m2ExtFull, { color: '#FFFFFF', weight: 10.5, opacity: 0.95, interactive: false }).addTo(layers.route);
  L.polyline(geometry.tracks.m2ExtFull, { color: c.M2, weight: 6.2, opacity: 1 }).addTo(layers.route);

  // 3. Cendere Metro Viaduct Deck, Pier Ticks, Tunnel Portals & Callout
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
    .on('click', () => openViaductProfile(true))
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
    .on('click', () => openViaductProfile(true))
    .addTo(layers.viaduct);

  // Mid-viaduct callout label shown at zoom >= 14 so route-fit view stays uncluttered
  L.marker([41.10018, 28.98085], {
    icon: L.divIcon({
      className: 'viaduct-label-anchor',
      iconSize: [0, 0],
      html: `<button type="button" class="viaduct-callout-marker" style="transform:translate(-50%, 16px);">${t().viaductMapBadge}</button>`
    }),
    zIndexOffset: 300
  })
    .on('click', () => openProfile('cendere', true))
    .addTo(layers.viaductBadge);

  // Sular Idaresi - Alibeykoy Cep Otogari 71 m elevation drop TBM grade callout at zoom >= 14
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

  // 4. Primary M2 Branch Stations + Permanent Labels
  BRANCH_STATIONS.forEach((st) => {
    const isSelected = state.selectedStationId === st.id;
    const marker = L.marker([st.lat, st.lon], {
      icon: createStationIcon(st, isSelected),
      zIndexOffset: isSelected ? 600 : 450
    });

    marker.on('click', () => selectStation(st.id, true));
    marker.addTo(layers.stations);
    stationMarkerMap.set(st.id, marker);

    const isViaduct = st.structure === 'viaduct';
    const offsetMap = {
      top: [0, -14],
      bottom: [0, 14],
      left: [-14, 0],
      right: [14, 0]
    };

    const labelAnchor = L.circleMarker([st.lat, st.lon], {
      radius: 1,
      opacity: 0,
      fillOpacity: 0,
      interactive: false
    }).addTo(layers.labels);

    labelAnchor.bindTooltip(st.name, {
      permanent: true,
      direction: st.labelDir || 'top',
      offset: offsetMap[st.labelDir || 'top'],
      className: isViaduct
        ? 'metro-station-tooltip metro-station-tooltip--viaduct'
        : 'metro-station-tooltip'
    });
  });

  syncLayerVisibility();
}

function syncLayerVisibility() {
  if (state.showContext) layers.context.addTo(map);
  else map.removeLayer(layers.context);

  if (state.showViaduct) layers.viaduct.addTo(map);
  else map.removeLayer(layers.viaduct);

  if (state.showViaduct && map.getZoom() >= 14) layers.viaductBadge.addTo(map);
  else map.removeLayer(layers.viaductBadge);

  if (state.showLabels) layers.labels.addTo(map);
  else map.removeLayer(layers.labels);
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
    li.className = 'strip-node' + (st.structure === 'viaduct' ? ' strip-node--viaduct' : '');

    // Inter-station measured distance label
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
    }
    btn.appendChild(topMeta);

    const dot = document.createElement('span');
    dot.className = 'strip-dot' + (st.transfers.length > 0 ? ' strip-dot--interchange' : '');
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
    // Honest Empty / Corridor Overview State (R-27)
    container.innerHTML = `
      <p class="overview-intro">${txt.overviewIntro}</p>
      <ul class="overview-facts">
        <li><span>${txt.factTotal}</span><strong>${fmtKm(geometry.meta.totalBranchM)} km</strong></li>
        <li><span>${txt.factExtension}</span><strong>${fmtKm(geometry.meta.extensionM)} km</strong></li>
        <li><span>${txt.factViaduct}</span><strong>${geometry.meta.viaductSpanM} m</strong></li>
        <li><span>${txt.factStations}</span><strong>${txt.factStationsVal}</strong></li>
      </ul>
      <div class="slope-callout-box">
        <h3>${txt.slopeBoxTitle}</h3>
        <p>${txt.slopeBoxDesc}</p>
        <button type="button" id="btn-overview-slope" class="btn btn--primary btn--small">${txt.slopeBoxBtn}</button>
      </div>
      <div class="viaduct-callout-box">
        <h3>${txt.viaductBoxTitle}</h3>
        <p>${txt.viaductBoxDesc}</p>
        <button type="button" id="btn-overview-viaduct" class="btn btn--secondary btn--small">${txt.viaductBoxBtn}</button>
      </div>
    `;
    document.getElementById('btn-overview-slope')?.addEventListener('click', () => openProfile('sular', true));
    document.getElementById('btn-overview-viaduct')?.addEventListener('click', () => openProfile('cendere', true));
    return;
  }

  const idx = BRANCH_STATIONS.findIndex((s) => s.id === state.selectedStationId);
  const st = BRANCH_STATIONS[idx];
  const isViaduct = st.structure === 'viaduct';
  const prevDist = idx === 0 ? txt.metricStart : fmtDist(geometry.segmentDistancesM[idx - 1]);
  const cumDist = idx === 0 ? '0 m' : fmtDist(cumDists[idx]);
  const coordStr = `${st.lat.toFixed(6)}, ${st.lon.toFixed(6)}`;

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

  const railSign = st.railElevM > 0 ? '+' : '';
  const depthLabel = st.depthM > 0 ? `+${st.depthM} m` : `${st.depthM} m`;
  const showSlopeLink = st.id === 'sular-idaresi' || st.id === 'alibeykoy-otogar' || st.id === 'circir';

  container.innerHTML = `
    <div class="station-header-band">
      <div>
        <div class="station-seq">M2 · ${st.seq} / 0${BRANCH_STATIONS.length}</div>
        <h2 class="station-name-heading">${st.name}</h2>
        <p class="station-district">${st.district[state.lang]}</p>
      </div>
    </div>

    <div class="tag-row">
      <span class="struct-tag ${isViaduct ? 'struct-tag--viaduct' : 'struct-tag--underground'}">
        ${isViaduct ? txt.stationTypeViaduct : txt.stationTypeUnderground}
      </span>
      <span class="struct-tag ${st.status === 'existing' ? 'struct-tag--existing' : 'struct-tag--underground'}">
        ${st.status === 'existing' ? txt.statusExisting : txt.statusProject}
      </span>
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

    ${showSlopeLink ? `<button type="button" id="btn-station-slope-profile" class="btn btn--secondary btn--small">${txt.slopeBoxBtn}</button>` : ''}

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

  document.getElementById('btn-station-slope-profile')?.addEventListener('click', () => openProfile('sular', true));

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

function buildCendereProfileSvg(txt) {
  const profile = geometry.cendereProfile;
  const markers = geometry.meta.corridorMarkers;

  const W = 310;
  const H = 186;
  const padL = 32;
  const padR = 12;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxD = markers.hamidiyeM;
  const maxElev = 120;

  const xOf = (d) => +(padL + (d / maxD) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - e / maxElev) * plotH).toFixed(1);

  const terrainLine = profile.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.distM)},${yOf(p.groundElevM)}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(maxD)},${padT + plotH} L${padL},${padT + plotH} Z`;

  const xSey = xOf(0);
  const ySey = yOf(60);
  const xEP = xOf(markers.eastPortalM);
  const yEP = yOf(36);
  const xAtlas = xOf(markers.atlasM);
  const yAtlas = yOf(36);
  const xWP = xOf(markers.westPortalM);
  const yWP = yOf(38);
  const xHam = xOf(markers.hamidiyeM);
  const yHam = yOf(58);

  const pierDists = [markers.eastPortalM + 95, markers.eastPortalM + 205, markers.eastPortalM + 315, markers.atlasM, markers.westPortalM - 55];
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
    .map((d) => {
      const gx = xOf(d);
      const gy = yOf(interpGround(d));
      return `<line x1="${gx}" y1="${yEP + 2}" x2="${gx}" y2="${gy}" stroke="#78350F" stroke-width="2.2"/>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileTitle}">
      ${[0, 40, 80, 120]
        .map(
          (e) => `<g>
            <line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="#E2E8F0" stroke-width="1"/>
            <text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="9" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text>
          </g>`
        )
        .join('')}
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.6"/>
      ${piersSvg}
      <path d="M${xSey},${ySey} L${xEP},${yEP}" fill="none" stroke="#059A4D" stroke-width="3" stroke-dasharray="5 3"/>
      <path d="M${xWP},${yWP} L${xHam},${yHam}" fill="none" stroke="#059A4D" stroke-width="3" stroke-dasharray="5 3"/>
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#78350F" stroke-width="6.5" stroke-linecap="butt"/>
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#059A4D" stroke-width="3"/>
      <circle cx="${xEP}" cy="${yEP}" r="3.5" fill="#FEF3C7" stroke="#0E1E36" stroke-width="1.5"/>
      <circle cx="${xWP}" cy="${yWP}" r="3.5" fill="#FEF3C7" stroke="#0E1E36" stroke-width="1.5"/>
      <circle cx="${xSey}" cy="${ySey}" r="4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.2"/>
      <circle cx="${xAtlas}" cy="${yAtlas}" r="4.5" fill="#FEF3C7" stroke="#78350F" stroke-width="2.2"/>
      <circle cx="${xHam}" cy="${yHam}" r="4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.2"/>
      <text x="${xSey}" y="${H - 14}" text-anchor="start" font-size="9.5" font-weight="700" fill="#0E1E36">Seyrantepe</text>
      <rect x="${(xAtlas - 32).toFixed(1)}" y="${(yAtlas - 23).toFixed(1)}" width="64" height="14" rx="3" fill="#FEF3C7" stroke="#F59E0B" stroke-width="0.9"/>
      <text x="${xAtlas}" y="${yAtlas - 13}" text-anchor="middle" font-size="9.2" font-weight="700" fill="#78350F">Atlas-Vadi</text>
      <text x="${xHam}" y="${H - 14}" text-anchor="end" font-size="9.5" font-weight="700" fill="#0E1E36">Hamidiye</text>
      <text x="${(xEP + xWP) / 2}" y="${H - 14}" text-anchor="middle" font-size="9" font-weight="600" fill="#78350F">Cendere (9 m)</text>
    </svg>
  `;
}

function buildSularAlibeykoyProfileSvg(txt) {
  const full = geometry.fullProfile;
  const startD = 3355; // Sular Idaresi-Osmanpasa
  const endD = 6662;   // Circir M7
  const seg = full.filter((p) => p.distM >= startD - 60 && p.distM <= endD + 60);

  const W = 310;
  const H = 200;
  const padL = 34;
  const padR = 12;
  const padT = 16;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minElev = -30;
  const maxElev = 100;

  const xOf = (d) => +(padL + ((d - startD) / (endD - startD)) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - (e - minElev) / (maxElev - minElev)) * plotH).toFixed(1);

  const terrainPts = seg.map((p) => [xOf(Math.max(startD, Math.min(endD, p.distM))), yOf(p.groundElevM)]);
  const terrainLine = terrainPts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(endD)},${padT + plotH} L${padL},${padT + plotH} Z`;

  const xSul = xOf(3355), ySul = yOf(32), ySulG = yOf(86);
  const xGul = xOf(4658), yGul = yOf(-9);
  const xAli = xOf(5318), yAli = yOf(-14), yAliG = yOf(15);
  const xStr = xOf(5660), yStr = yOf(-15);
  const xCir = xOf(6662), yCir = yOf(22), yCirG = yOf(84);

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileSularTitle}">
      ${[-20, 0, 40, 80]
        .map(
          (e) => `<g>
            <line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="${e === 0 ? '#94A3B8' : '#E2E8F0'}" stroke-width="1" ${e === 0 ? 'stroke-dasharray="3 3"' : ''}/>
            <text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="8.8" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text>
          </g>`
        )
        .join('')}

      <!-- Natural terrain -->
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.6"/>

      <!-- Vertical station shafts showing differential depth balancing -->
      <line x1="${xSul}" y1="${ySulG}" x2="${xSul}" y2="${ySul}" stroke="#0E1E36" stroke-width="2.4" stroke-dasharray="2 2"/>
      <line x1="${xAli}" y1="${yAliG}" x2="${xAli}" y2="${yAli}" stroke="#0E1E36" stroke-width="2.4" stroke-dasharray="2 2"/>
      <line x1="${xCir}" y1="${yCirG}" x2="${xCir}" y2="${yCir}" stroke="#0E1E36" stroke-width="2" stroke-dasharray="2 2"/>

      <!-- Engineered TBM vertical alignment -->
      <path d="M${xSul},${ySul} L${xGul},${yGul} L${xAli},${yAli} L${xStr},${yStr} L${xCir},${yCir}" fill="none" stroke="#059A4D" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- Station dots -->
      <circle cx="${xSul}" cy="${ySul}" r="4.2" fill="#FFFFFF" stroke="#059A4D" stroke-width="2.4"/>
      <circle cx="${xAli}" cy="${yAli}" r="4.5" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.4"/>
      <circle cx="${xCir}" cy="${yCir}" r="4.5" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.4"/>

      <!-- Engineering callout pills -->
      <rect x="${(xSul + 4).toFixed(1)}" y="${(ySulG + 12).toFixed(1)}" width="46" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.9"/>
      <text x="${(xSul + 27).toFixed(1)}" y="${(ySulG + 22).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">-54 m</text>

      <rect x="${((xSul + xGul) / 2 - 22).toFixed(1)}" y="${((ySul + yGul) / 2 - 19).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xSul + xGul) / 2 + 1).toFixed(1)}" y="${((ySul + yGul) / 2 - 9).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#04783B">-3.15%</text>

      <rect x="${(xAli - 24).toFixed(1)}" y="${(yAliG - 20).toFixed(1)}" width="48" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.9"/>
      <text x="${xAli}" y="${(yAliG - 10).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">-29 m</text>

      <rect x="${((xStr + xCir) / 2 - 22).toFixed(1)}" y="${((yStr + yCir) / 2 + 5).toFixed(1)}" width="46" height="14" rx="3" fill="#E8F5EE" stroke="#04783B" stroke-width="0.9"/>
      <text x="${((xStr + xCir) / 2 + 1).toFixed(1)}" y="${((yStr + yCir) / 2 + 15).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#04783B">+3.69%</text>

      <!-- Bottom station names -->
      <text x="${xSul}" y="${H - 14}" text-anchor="start" font-size="9" font-weight="700" fill="#0E1E36">Sular (86m)</text>
      <text x="${xAli}" y="${H - 14}" text-anchor="middle" font-size="9" font-weight="700" fill="#0E1E36">Alibeyköy (15m)</text>
      <text x="${xCir}" y="${H - 14}" text-anchor="end" font-size="9" font-weight="700" fill="#0E1E36">Çırçır (84m)</text>
    </svg>
  `;
}

function buildFullProfileSvg(txt) {
  const full = geometry.fullProfile;
  const ctrl = geometry.verticalControl;
  const maxD = 6662;

  const W = 310;
  const H = 196;
  const padL = 34;
  const padR = 12;
  const padT = 16;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minElev = -30;
  const maxElev = 120;

  const xOf = (d) => +(padL + (d / maxD) * plotW).toFixed(1);
  const yOf = (e) => +(padT + (1 - (e - minElev) / (maxElev - minElev)) * plotH).toFixed(1);

  const terrainLine = full.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.distM)},${yOf(p.groundElevM)}`).join(' ');
  const terrainArea = `${terrainLine} L${xOf(maxD)},${padT + plotH} L${padL},${padT + plotH} Z`;
  const railLine = ctrl.map((c, i) => `${i === 0 ? 'M' : 'L'}${xOf(c.distM)},${yOf(c.railElevM)}`).join(' ');

  const xEP = xOf(1041), yEP = yOf(36);
  const xWP = xOf(1594), yWP = yOf(38);
  const xAtlas = xOf(1471), yAtlas = yOf(36);
  const xSul = xOf(3355), ySul = yOf(32);
  const xAli = xOf(5318), yAli = yOf(-14);
  const xCir = xOf(6662), yCir = yOf(22);

  return `
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${txt.profileFullTitle}">
      ${[-20, 0, 40, 80, 120]
        .map(
          (e) => `<g>
            <line x1="${padL}" y1="${yOf(e)}" x2="${W - padR}" y2="${yOf(e)}" stroke="${e === 0 ? '#94A3B8' : '#E2E8F0'}" stroke-width="1" ${e === 0 ? 'stroke-dasharray="3 3"' : ''}/>
            <text x="${padL - 5}" y="${yOf(e) + 3}" text-anchor="end" font-size="8.5" fill="#475569" font-family="IBM Plex Mono, monospace">${e}m</text>
          </g>`
        )
        .join('')}
      <path d="${terrainArea}" fill="#DCE5EE" opacity="0.85"/>
      <path d="${terrainLine}" fill="none" stroke="#64748B" stroke-width="1.5"/>
      <path d="${railLine}" fill="none" stroke="#059A4D" stroke-width="2.6" stroke-dasharray="4 2.5"/>
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#78350F" stroke-width="6"/>
      <path d="M${xEP},${yEP} L${xWP},${yWP}" fill="none" stroke="#059A4D" stroke-width="2.6"/>
      <circle cx="${xOf(0)}" cy="${yOf(60)}" r="3.2" fill="#FFFFFF" stroke="#059A4D" stroke-width="2"/>
      <circle cx="${xAtlas}" cy="${yAtlas}" r="3.6" fill="#FEF3C7" stroke="#78350F" stroke-width="2"/>
      <circle cx="${xOf(2464)}" cy="${yOf(58)}" r="3.2" fill="#FFFFFF" stroke="#059A4D" stroke-width="2"/>
      <circle cx="${xSul}" cy="${ySul}" r="3.4" fill="#FFFFFF" stroke="#059A4D" stroke-width="2"/>
      <circle cx="${xAli}" cy="${yAli}" r="3.8" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.2"/>
      <circle cx="${xCir}" cy="${yCir}" r="3.8" fill="#FFFFFF" stroke="#0E1E36" stroke-width="2.2"/>
      <text x="${xOf(0)}" y="${H - 14}" text-anchor="start" font-size="8.5" font-weight="700" fill="#0E1E36">Seyr.</text>
      <text x="${xAtlas}" y="${H - 14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350F">Viyadük</text>
      <text x="${xSul}" y="${H - 14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">Sular</text>
      <text x="${xAli}" y="${H - 14}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0E1E36">Alibeyköy</text>
      <text x="${xCir}" y="${H - 14}" text-anchor="end" font-size="8.5" font-weight="700" fill="#0E1E36">Çırçır</text>
    </svg>
  `;
}

function renderViaductProfilePanel() {
  const container = document.getElementById('panel-viaduct');
  const txt = t();
  const mode = state.profileMode;
  const eng = geometry.meta.sularAlibeykoyEngineering;

  const title = mode === 'sular' ? txt.profileSularTitle : (mode === 'full' ? txt.profileFullTitle : txt.profileTitle);
  const subtitle = mode === 'sular' ? txt.profileSularSubtitle : (mode === 'full' ? txt.profileFullSubtitle : txt.profileSubtitle);
  const source = mode === 'sular' ? txt.profileSularSource : (mode === 'full' ? txt.profileFullSource : txt.profileSource);
  const svg = mode === 'sular' ? buildSularAlibeykoyProfileSvg(txt) : (mode === 'full' ? buildFullProfileSvg(txt) : buildCendereProfileSvg(txt));
  const zoomBtnLabel = mode === 'sular' ? txt.profileZoomSularBtn : (mode === 'full' ? txt.profileZoomFullBtn : txt.profileZoomBtn);

  const kpiHtml = mode === 'sular' && eng
    ? `<div class="profile-kpis">
        <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Zemin / Ray farkı' : 'Ground / Rail drop'}</span><strong>${eng.surfaceDropM} m → ${eng.railDropM} m</strong></div>
        <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Pik TBM eğimi' : 'Peak TBM grade'}</span><strong>${eng.peakDescentGradePct}% / 4%</strong></div>
        <div class="profile-kpi"><span>${state.lang === 'tr' ? 'Vadi / Dere örtüsü' : 'Valley cover'}</span><strong>${eng.gullyCoverM} m / ${eng.streamCoverM} m</strong></div>
      </div>`
    : '';

  container.innerHTML = `
    <div class="profile-mode-bar" role="group" aria-label="${txt.tabViaduct}">
      <button type="button" class="profile-mode-btn ${mode === 'sular' ? 'is-active' : ''}" data-profile-mode="sular">${txt.profileModeSular}</button>
      <button type="button" class="profile-mode-btn ${mode === 'cendere' ? 'is-active' : ''}" data-profile-mode="cendere">${txt.profileModeCendere}</button>
      <button type="button" class="profile-mode-btn ${mode === 'full' ? 'is-active' : ''}" data-profile-mode="full">${txt.profileModeFull}</button>
    </div>
    <div>
      <h2 class="profile-title">${title}</h2>
      <p class="profile-subtitle">${subtitle}</p>
    </div>
    <div class="profile-svg-wrap">${svg}</div>
    ${kpiHtml}
    <div class="legend-block" style="border-top:0;padding-top:0;">
      <div class="legend-item">
        <span class="swatch swatch--viaduct" aria-hidden="true"></span>
        <span>${txt.profileViaduct} (${geometry.meta.viaductSpanM} m)</span>
      </div>
      <div class="legend-item">
        <span class="swatch" style="background:repeating-linear-gradient(90deg,#059A4D 0 6px,transparent 6px 9px);height:4px;" aria-hidden="true"></span>
        <span>${txt.profileTunnel}</span>
      </div>
      <div class="legend-item">
        <span class="swatch" style="background:#94A3B8;height:4px;" aria-hidden="true"></span>
        <span>${txt.profileGround}</span>
      </div>
    </div>
    <p class="profile-source">${source}</p>
    <button type="button" id="btn-profile-zoom" class="btn btn--primary">${zoomBtnLabel}</button>
  `;

  container.querySelectorAll('[data-profile-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profileMode = btn.dataset.profileMode;
      renderViaductProfilePanel();
    });
  });

  document.getElementById('btn-profile-zoom')?.addEventListener('click', () => {
    if (state.profileMode === 'sular') focusSularAlibeykoyOnMap();
    else if (state.profileMode === 'full') fitEntireRoute();
    else focusViaductOnMap();
  });
}

function setDrawerOpen(isOpen) {
  const drawer = document.getElementById('inspector-drawer');
  const reopen = document.getElementById('btn-open-drawer');
  drawer.hidden = !isOpen;
  reopen.hidden = isOpen;
}

function switchTab(tab) {
  state.activeTab = tab;
  const tabStation = document.getElementById('tab-station');
  const tabViaduct = document.getElementById('tab-viaduct');
  const panelStation = document.getElementById('panel-station');
  const panelViaduct = document.getElementById('panel-viaduct');

  const isStation = tab === 'station';
  tabStation.classList.toggle('is-active', isStation);
  tabStation.setAttribute('aria-selected', String(isStation));
  panelStation.hidden = !isStation;

  tabViaduct.classList.toggle('is-active', !isStation);
  tabViaduct.setAttribute('aria-selected', String(!isStation));
  panelViaduct.hidden = isStation;
}

function selectStation(stationId, flyTo = true) {
  state.selectedStationId = stationId;
  setDrawerOpen(true);
  switchTab('station');
  renderStationPanel();
  renderStripDiagram();

  // Refresh selected marker ring
  BRANCH_STATIONS.forEach((st) => {
    const marker = stationMarkerMap.get(st.id);
    if (marker) {
      const selected = st.id === stationId;
      marker.setIcon(createStationIcon(st, selected));
      marker.setZIndexOffset(selected ? 600 : 450);
    }
  });

  if (flyTo) {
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
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds(geometry.tracks.m2ExtViaduct);
  map.fitBounds(bounds.pad(0.45), { animate: !reduceMotion, maxZoom: 16 });
}

function focusSularAlibeykoyOnMap() {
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

function openProfile(mode = 'cendere', zoomMap = true) {
  state.profileMode = mode;
  setDrawerOpen(true);
  switchTab('viaduct');
  renderViaductProfilePanel();
  if (zoomMap) {
    if (mode === 'sular') focusSularAlibeykoyOnMap();
    else if (mode === 'full') fitEntireRoute();
    else focusViaductOnMap();
  }
}

function openViaductProfile(zoomMap = true) {
  openProfile('cendere', zoomMap);
}

function fitEntireRoute() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bounds = L.latLngBounds([
    ...geometry.tracks.m2BranchExisting,
    ...geometry.tracks.m2ExtFull
  ]);
  const isDesktop = window.innerWidth > 960;
  map.fitBounds(bounds, {
    paddingTopLeft: isDesktop ? [290, 36] : [24, 36],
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
  document.getElementById('btn-close-drawer').setAttribute('aria-label', txt.closePanel);
  document.getElementById('btn-toggle-controls').setAttribute('aria-label', txt.expandControls);

  const summary = document.getElementById('route-summary');
  if (geometry && summary) {
    summary.textContent = txt.routeSummary(
      BRANCH_STATIONS.length,
      fmtKm(geometry.meta.totalBranchM),
      fmtKm(geometry.meta.extensionM)
    );
  }

  if (geometry) {
    renderMapLayers();
    renderStripDiagram();
    renderStationPanel();
    renderViaductProfilePanel();
  }
}

function wireEvents() {
  document.getElementById('btn-fit-route').addEventListener('click', fitEntireRoute);
  document.getElementById('btn-viaduct-focus').addEventListener('click', () => openViaductProfile(true));

  document.getElementById('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    applyTranslations();
  });

  document.getElementById('btn-retry-tiles').addEventListener('click', () => {
    setBasemap(state.basemap === 'light' ? 'osm' : 'light');
  });

  // Basemap segmented buttons
  document.querySelectorAll('.seg-btn[data-basemap]').forEach((btn) => {
    btn.addEventListener('click', () => setBasemap(btn.dataset.basemap));
  });

  // Layer toggles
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

  // Collapsible controls panel
  document.getElementById('btn-toggle-controls').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const panel = btn.closest('.controls-panel');
    const body = document.getElementById('controls-body');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
    panel.classList.toggle('is-collapsed', expanded);
  });

  // Drawer tabs & close/open
  document.getElementById('tab-station').addEventListener('click', () => switchTab('station'));
  document.getElementById('tab-viaduct').addEventListener('click', () => switchTab('viaduct'));
  document.getElementById('btn-close-drawer').addEventListener('click', () => setDrawerOpen(false));
  document.getElementById('btn-open-drawer').addEventListener('click', () => setDrawerOpen(true));

  // Keyboard Escape closes drawer (R-26 / R-32)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const drawer = document.getElementById('inspector-drawer');
      if (!drawer.hidden) {
        setDrawerOpen(false);
        document.getElementById('btn-open-drawer').focus();
      }
    }
  });

  // Real PNG & SVG Exports (R-26)
  document.getElementById('btn-export-png').addEventListener('click', async () => {
    showInfoBanner(t().exportingPng, 5000);
    const result = await exportMapPNG({
      map,
      geometry,
      stations: BRANCH_STATIONS,
      contextStations: CONTEXT_STATIONS,
      state,
      t: t()
    });
    showInfoBanner(result.corsFallback ? t().exportPngFallback : t().exportedPng);
  });

  document.getElementById('btn-export-svg').addEventListener('click', () => {
    exportMapSVG({
      geometry,
      stations: BRANCH_STATIONS,
      contextStations: CONTEXT_STATIONS,
      state,
      t: t()
    });
    showInfoBanner(t().exportedSvg);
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
    center: [41.092, 28.972],
    zoom: 13
  });

  L.control.zoom({ position: 'bottomleft' }).addTo(map);
  L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 140 }).addTo(map);

  layers.context = L.layerGroup();
  layers.route = L.layerGroup().addTo(map);
  layers.viaduct = L.layerGroup();
  layers.viaductBadge = L.layerGroup();
  layers.stations = L.layerGroup().addTo(map);
  layers.labels = L.layerGroup();

  map.on('zoomend', syncLayerVisibility);

  setBasemap('osm');
  applyTranslations();
  wireEvents();
  fitEntireRoute();

  // Start collapsed on small mobile screens so map is unobstructed
  if (window.innerWidth <= 600) {
    const ctrlBtn = document.getElementById('btn-toggle-controls');
    ctrlBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('controls-body').hidden = true;
    ctrlBtn.closest('.controls-panel').classList.add('is-collapsed');
    setDrawerOpen(false);
  }
}

window.addEventListener('DOMContentLoaded', init);
