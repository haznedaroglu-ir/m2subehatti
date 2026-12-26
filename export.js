/**
 * Standalone vector SVG exporter with fit-to-scale embedded OSM basemap tiles
 * and deterministic collision-free label placement for M2 Sanayi - Çırçır (+ Kirazlı Vision).
 */

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function computeViaductPierTicks(ptsXY, spacingPx = 14, halfWidthPx = 8) {
  const ticks = [];
  let acc = spacingPx * 0.5;
  for (let i = 1; i < ptsXY.length; i++) {
    const [x1, y1] = ptsXY[i - 1];
    const [x2, y2] = ptsXY[i];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const segLen = Math.hypot(dx, dy);
    if (segLen < 0.001) continue;
    const nx = -dy / segLen;
    const ny = dx / segLen;
    let d = acc;
    while (d <= segLen) {
      const t = d / segLen;
      const cx = x1 + dx * t;
      const cy = y1 + dy * t;
      ticks.push([
        cx - nx * halfWidthPx,
        cy - ny * halfWidthPx,
        cx + nx * halfWidthPx,
        cy + ny * halfWidthPx
      ]);
      d += spacingPx;
    }
    acc = d - segLen;
  }
  return ticks;
}

function fmtKmLang(meters, lang) {
  const v = (meters / 1000).toFixed(2);
  return lang === 'tr' ? v.replace('.', ',') : v;
}

function rectsOverlap(a, b, pad = 0) {
  return !(
    a.x + a.w + pad <= b.x ||
    b.x + b.w + pad <= a.x ||
    a.y + a.h + pad <= b.y ||
    b.y + b.h + pad <= a.y
  );
}

function rectOverlapArea(a, b, pad = 0) {
  const ox = Math.max(0, Math.min(a.x + a.w + pad, b.x + b.w + pad) - Math.max(a.x - pad, b.x - pad));
  const oy = Math.max(0, Math.min(a.y + a.h + pad, b.y + b.h + pad) - Math.max(a.y - pad, b.y - pad));
  return ox * oy;
}

/**
 * Deterministic collision-free label placement for both live map and SVG export.
 * Evaluates preferred and fallback slots around each station, penalizing
 * overlaps with previously placed labels, station dots, and frame edges.
 */
export function layoutExportLabels(items, bounds) {
  const placed = [];
  const dotBoxes = items.map((it) => ({
    id: it.id,
    x: it.x - it.r - 4,
    y: it.y - it.r - 4,
    w: (it.r + 4) * 2,
    h: (it.r + 4) * 2
  }));

  const dirOrderMap = {
    top: ['top', 'top-left', 'top-right', 'bottom', 'left', 'right', 'top-far', 'top-left-far', 'top-right-far', 'bottom-far', 'left-far', 'right-far'],
    bottom: ['bottom', 'bottom-left', 'bottom-right', 'top', 'left', 'right', 'bottom-far', 'bottom-left-far', 'bottom-right-far', 'top-far', 'left-far', 'right-far'],
    left: ['left', 'top-left', 'bottom-left', 'top', 'bottom', 'right', 'left-far', 'top-left-far', 'bottom-left-far', 'top-far', 'bottom-far', 'right-far'],
    right: ['right', 'top-right', 'bottom-right', 'top', 'bottom', 'left', 'right-far', 'top-right-far', 'bottom-right-far', 'top-far', 'bottom-far', 'left-far']
  };

  const candidateRect = (it, slot) => {
    const gap = it.r + 7;
    const farGap = it.r + 30;
    const { x, y, w, h } = it;
    switch (slot) {
      case 'top': return { x: x - w / 2, y: y - gap - h, w, h, leader: false };
      case 'bottom': return { x: x - w / 2, y: y + gap, w, h, leader: false };
      case 'left': return { x: x - gap - w, y: y - h / 2, w, h, leader: false };
      case 'right': return { x: x + gap, y: y - h / 2, w, h, leader: false };
      case 'top-left': return { x: x - w + 10, y: y - gap - h - 4, w, h, leader: false };
      case 'top-right': return { x: x - 10, y: y - gap - h - 4, w, h, leader: false };
      case 'bottom-left': return { x: x - w + 10, y: y + gap + 4, w, h, leader: false };
      case 'bottom-right': return { x: x - 10, y: y + gap + 4, w, h, leader: false };
      case 'top-far': return { x: x - w / 2, y: y - farGap - h, w, h, leader: true };
      case 'bottom-far': return { x: x - w / 2, y: y + farGap, w, h, leader: true };
      case 'left-far': return { x: x - farGap - w, y: y - h / 2, w, h, leader: true };
      case 'right-far': return { x: x + farGap, y: y - h / 2, w, h, leader: true };
      case 'top-left-far': return { x: x - w - 10, y: y - farGap - h, w, h, leader: true };
      case 'top-right-far': return { x: x + 10, y: y - farGap - h, w, h, leader: true };
      case 'bottom-left-far': return { x: x - w - 10, y: y + farGap, w, h, leader: true };
      case 'bottom-right-far': return { x: x + 10, y: y + farGap, w, h, leader: true };
      default: return { x: x - w / 2, y: y - gap - h, w, h, leader: false };
    }
  };

  items.forEach((it) => {
    const slots = dirOrderMap[it.preferredDir || 'top'] || dirOrderMap.top;
    let best = null;
    let bestScore = Infinity;

    slots.forEach((slot, slotIdx) => {
      const cand = candidateRect(it, slot);
      let score = slotIdx * 12 + (cand.leader ? 22 : 0);

      if (cand.x < bounds.left + 6) score += 2000 + (bounds.left + 6 - cand.x) * 40;
      if (cand.x + cand.w > bounds.right - 6) score += 2000 + (cand.x + cand.w - (bounds.right - 6)) * 40;
      if (cand.y < bounds.top + 6) score += 2000 + (bounds.top + 6 - cand.y) * 40;
      if (cand.y + cand.h > bounds.bottom - 6) score += 2000 + (cand.y + cand.h - (bounds.bottom - 6)) * 40;

      placed.forEach((p) => {
        if (rectsOverlap(cand, p.rect, 5)) {
          score += 5000 + rectOverlapArea(cand, p.rect, 5) * 20;
        }
      });

      dotBoxes.forEach((db) => {
        if (rectsOverlap(cand, db, 2)) {
          score += 3500 + rectOverlapArea(cand, db, 2) * 15;
        }
      });

      if (score < bestScore) {
        bestScore = score;
        best = { item: it, rect: cand, slot };
      }
    });

    placed.push(best);
  });

  return placed;
}

function lonToMercX(lon) {
  return (lon + 180) / 360;
}

function latToMercY(lat) {
  const rad = (lat * Math.PI) / 180;
  return (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function collectLoadedOsmTiles(map) {
  const cache = new Map();
  if (!map || !map.getContainer) return cache;
  const imgs = map.getContainer().querySelectorAll('.leaflet-tile-loaded');
  imgs.forEach((img) => {
    if (!img.complete || img.naturalWidth === 0) return;
    const m = (img.src || '').match(/tile\.openstreetmap\.org\/(\d+)\/(\d+)\/(\d+)\.png/);
    if (!m) return;
    try {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      cache.set(`${m[1]}/${m[2]}/${m[3]}`, c.toDataURL('image/png'));
    } catch {
      // Ignore tainted canvas; fetch fallback will try cleanly
    }
  });
  return cache;
}

async function fetchOsmTilesEmbedded(tileJobs, domTileCache, concurrency = 4) {
  const results = new Array(tileJobs.length).fill(null);
  let cursor = 0;

  async function worker() {
    while (cursor < tileJobs.length) {
      const idx = cursor++;
      const job = tileJobs[idx];
      const key = `${job.z}/${job.tx}/${job.ty}`;
      const cached = domTileCache.get(key);
      if (cached) {
        results[idx] = { ...job, dataUrl: cached };
        continue;
      }
      try {
        const resp = await fetch(`https://tile.openstreetmap.org/${key}.png`, {
          mode: 'cors',
          cache: 'force-cache',
          referrerPolicy: 'strict-origin-when-cross-origin'
        });
        if (!resp.ok) continue;
        const blob = await resp.blob();
        const dataUrl = await blobToDataUrl(blob);
        results[idx] = { ...job, dataUrl };
      } catch {
        // Skip failed tile; fallback activates if zero tiles succeed
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, tileJobs.length) }, worker));
  return results.filter(Boolean);
}

export async function exportMapSVG({ map, geometry, stations, contextStations, state, t }) {
  const W = 1800;
  const H = 1040;
  const headerH = 84;
  const footerH = 136;
  const mapTop = headerH;
  const mapH = H - headerH - footerH;
  const pad = 76;

  // Fit entire Sanayi - Kirazlı corridor in exact Web Mercator space
  const allPts = [
    ...geometry.tracks.m2BranchExisting,
    ...geometry.tracks.m2ExtFull,
    ...geometry.tracks.m2VisionExt,
    ...(state.showContext ? geometry.tracks.f3 : [])
  ];

  let minMx = Infinity, maxMx = -Infinity, minMy = Infinity, maxMy = -Infinity;
  let latSum = 0;
  allPts.forEach(([lat, lon]) => {
    const mx = lonToMercX(lon);
    const my = latToMercY(lat);
    if (mx < minMx) minMx = mx;
    if (mx > maxMx) maxMx = mx;
    if (my < minMy) minMy = my;
    if (my > maxMy) maxMy = my;
    latSum += lat;
  });
  const midLat = latSum / Math.max(1, allPts.length);

  const availW = W - pad * 2;
  const availH = mapH - pad * 2;
  const spanMx = Math.max(1e-6, maxMx - minMx);
  const spanMy = Math.max(1e-6, maxMy - minMy);
  const worldPx = Math.min(availW / spanMx, availH / spanMy);
  const centerMx = (minMx + maxMx) / 2;
  const centerMy = (minMy + maxMy) / 2;

  const proj = ([lat, lon]) => [
    +(W / 2 + (lonToMercX(lon) - centerMx) * worldPx).toFixed(1),
    +(mapTop + mapH / 2 + (latToMercY(lat) - centerMy) * worldPx).toFixed(1)
  ];

  const toPath = (coords) =>
    coords.map((pt, i) => `${i === 0 ? 'M' : 'L'}${proj(pt).join(',')}`).join(' ');

  // Determine covering OSM tiles at fit-to-scale integer zoom (cap tile count for fast export)
  let tileZoom = Math.max(12, Math.min(14, Math.ceil(Math.log2(worldPx / 256))));
  const buildTileGrid = (z) => {
    const n = 2 ** z;
    const viewLeftMx = centerMx - (W / 2) / worldPx;
    const viewRightMx = centerMx + (W / 2) / worldPx;
    const viewTopMy = centerMy - (mapH / 2) / worldPx;
    const viewBottomMy = centerMy + (mapH / 2) / worldPx;
    const txMin = Math.max(0, Math.floor(viewLeftMx * n));
    const txMax = Math.min(n - 1, Math.floor(viewRightMx * n));
    const tyMin = Math.max(0, Math.floor(viewTopMy * n));
    const tyMax = Math.min(n - 1, Math.floor(viewBottomMy * n));
    const tilePx = worldPx / n;
    const jobs = [];
    for (let tx = txMin; tx <= txMax; tx++) {
      for (let ty = tyMin; ty <= tyMax; ty++) {
        const x = W / 2 + (tx / n - centerMx) * worldPx;
        const y = mapTop + mapH / 2 + (ty / n - centerMy) * worldPx;
        jobs.push({ z, tx, ty, x, y, size: tilePx });
      }
    }
    return jobs;
  };

  let tileJobs = buildTileGrid(tileZoom);
  if (tileJobs.length > 56 && tileZoom > 12) {
    tileZoom -= 1;
    tileJobs = buildTileGrid(tileZoom);
  }

  const domTileCache = collectLoadedOsmTiles(map);
  const loadedTiles = await fetchOsmTilesEmbedded(tileJobs, domTileCache);
  const tilesFallback = loadedTiles.length === 0;

  const c = geometry.colors;
  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`);
  parts.push(`<defs><clipPath id="mapClip"><rect x="0" y="${mapTop}" width="${W}" height="${mapH}"/></clipPath></defs>`);
  parts.push(`<style>
    text { font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .mono { font-family: "IBM Plex Mono", ui-monospace, monospace; }
  </style>`);

  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#F6F8FA"/>`);

  // Softened (80% opacity) embedded OSM basemap tiles, or clean graticule fallback
  if (!tilesFallback) {
    parts.push(`<g clip-path="url(#mapClip)" opacity="0.8">`);
    loadedTiles.forEach((tile) => {
      // +0.6px bleed prevents subpixel seams between adjacent tiles in SVG viewers
      const sz = (tile.size + 0.6).toFixed(2);
      parts.push(`<image x="${tile.x.toFixed(2)}" y="${tile.y.toFixed(2)}" width="${sz}" height="${sz}" href="${tile.dataUrl}" preserveAspectRatio="none"/>`);
    });
    parts.push(`</g>`);
  } else {
    parts.push(`<g clip-path="url(#mapClip)" stroke="#E2E8F0" stroke-width="1">`);
    for (let lon = 28.80; lon <= 29.04; lon += 0.02) {
      const [x] = proj([midLat, lon]);
      parts.push(`<line x1="${x}" y1="${mapTop}" x2="${x}" y2="${mapTop + mapH}"/>`);
    }
    for (let lat = 41.01; lat <= 41.13; lat += 0.01) {
      const [, y] = proj([lat, 28.92]);
      parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
    }
    parts.push(`</g>`);
  }

  parts.push(`<g clip-path="url(#mapClip)" fill="none" stroke-linecap="round" stroke-linejoin="round">`);

  if (state.showContext) {
    const contextTracks = [
      [geometry.tracks.m1b, c.M1B, 4.2, 0.8],
      [geometry.tracks.m2Trunk, c.M2, 4.2, 0.7],
      [geometry.tracks.m3, c.M3, 4.2, 0.85],
      [geometry.tracks.m7, c.M7, 4.8, 0.88],
      [geometry.tracks.t4, c.T4, 4.2, 0.85],
      [geometry.tracks.t5, c.T5, 4.0, 0.82],
      [geometry.tracks.f3, c.F3, 3.6, 0.85]
    ];
    contextTracks.forEach(([coords, color, w, op]) => {
      if (!coords || coords.length < 2) return;
      const d = toPath(coords);
      parts.push(`<path d="${d}" stroke="#FFFFFF" stroke-width="${(w + 3.8).toFixed(1)}" opacity="0.92"/>`);
      parts.push(`<path d="${d}" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`);
    });
  }

  // Primary İBB M2 solid
  parts.push(`<path d="${toPath(geometry.tracks.m2BranchExisting)}" stroke="#FFFFFF" stroke-width="12.5"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2BranchExisting)}" stroke="${c.M2}" stroke-width="7.2"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2ExtFull)}" stroke="#FFFFFF" stroke-width="12.5"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2ExtFull)}" stroke="${c.M2}" stroke-width="7.2"/>`);

  // Vision Extension dashed
  parts.push(`<path d="${toPath(geometry.tracks.m2VisionExt)}" stroke="#FFFFFF" stroke-width="11.5" stroke-dasharray="14 10" stroke-linecap="butt"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2VisionExt)}" stroke="${c.M2}" stroke-width="6.8" stroke-dasharray="14 10" stroke-linecap="butt"/>`);

  if (state.showViaduct) {
    const vPath = toPath(geometry.tracks.m2ExtViaduct);
    parts.push(`<path d="${vPath}" stroke="#78350F" stroke-width="16"/>`);
    parts.push(`<path d="${vPath}" stroke="#FEF3C7" stroke-width="12"/>`);
    parts.push(`<path d="${vPath}" stroke="${c.M2}" stroke-width="7.2"/>`);

    const vPts = geometry.tracks.m2ExtViaduct.map(proj);
    const ticks = computeViaductPierTicks(vPts, 11, 10);
    ticks.forEach(([x1, y1, x2, y2]) => {
      parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#78350F" stroke-width="2"/>`);
    });

    [geometry.portals.east, geometry.portals.west].forEach((p) => {
      const [px, py] = proj([p.lat, p.lon]);
      parts.push(`<circle cx="${px}" cy="${py}" r="6.5" fill="#FEF3C7" stroke="#0E1E36" stroke-width="2.2"/>`);
    });
  }

  if (state.showContext) {
    contextStations.forEach((st) => {
      const [x, y] = proj([st.lat, st.lon]);
      parts.push(`<circle cx="${x}" cy="${y}" r="4.2" fill="#FFFFFF" stroke="${c[st.line] || '#475569'}" stroke-width="2.2"/>`);
    });
  }

  // 1. Draw all station circles first
  const svgLabelInputs = [];
  stations.forEach((st) => {
    const [x, y] = proj([st.lat, st.lon]);
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    const isVision = st.status === 'vision';
    const r = isInterchange ? 9.5 : 7.5;

    parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${isInterchange ? '#0E1E36' : (isViaduct ? '#78350F' : c.M2)}" stroke-width="${isInterchange ? 3.8 : 3.2}" ${isVision && !isInterchange ? 'stroke-dasharray="4 2.5"' : ''}/>`);
    if (isInterchange) {
      parts.push(`<circle cx="${x}" cy="${y}" r="${r - 3.2}" fill="none" stroke="${c.M2}" stroke-width="2.2"/>`);
    }

    if (state.showLabels) {
      const approxW = Math.round(st.name.length * 7.2 + 20);
      svgLabelInputs.push({
        id: st.id,
        station: st,
        x,
        y,
        r,
        w: approxW,
        h: 24,
        preferredDir: st.labelDir || 'top'
      });
    }
  });

  // 2. Draw collision-free station labels above all tracks & circles
  if (state.showLabels && svgLabelInputs.length) {
    const placedSvgLabels = layoutExportLabels(svgLabelInputs, {
      left: 12,
      right: W - 12,
      top: mapTop + 12,
      bottom: mapTop + mapH - 12
    });

    placedSvgLabels.forEach(({ item, rect }) => {
      const st = item.station;
      const isViaduct = st.structure === 'viaduct';
      const isVision = st.status === 'vision';

      if (rect.leader) {
        const cx = Math.max(rect.x, Math.min(item.x, rect.x + rect.w));
        const cy = Math.max(rect.y, Math.min(item.y, rect.y + rect.h));
        parts.push(`<line x1="${item.x}" y1="${item.y}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${isViaduct ? '#92400E' : '#475569'}" stroke-width="1.3"/>`);
      }

      parts.push(`<rect x="${rect.x.toFixed(1)}" y="${rect.y.toFixed(1)}" width="${rect.w.toFixed(1)}" height="${rect.h}" rx="4" fill="${isViaduct ? '#FFFBEB' : (isVision ? '#F7FDF9' : '#FFFFFF')}" stroke="${isViaduct ? '#92400E' : (isVision ? '#04783B' : '#0E1E36')}" stroke-width="1.5" ${isVision ? 'stroke-dasharray="4 2.5"' : ''}/>`);
      parts.push(`<text x="${(rect.x + rect.w / 2).toFixed(1)}" y="${(rect.y + 16).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${isViaduct ? '#78350F' : '#0E1E36'}">${escapeXml(st.name)}</text>`);
    });
  }

  parts.push(`</g>`);

  // Scale Bar (2 km in exact Web Mercator ground meters at midLat)
  const metersPerWorld = 40075016.686 * Math.cos((midLat * Math.PI) / 180);
  const kmPx = +((2000 / metersPerWorld) * worldPx).toFixed(1);
  parts.push(`<g transform="translate(36, ${mapTop + mapH - 36})">`);
  parts.push(`<rect x="-8" y="-16" width="${kmPx + 46}" height="32" rx="4" fill="#FFFFFF" fill-opacity="0.94" stroke="#D5DCE4" stroke-width="1"/>`);
  parts.push(`<line x1="0" y1="4" x2="${kmPx}" y2="4" stroke="#0E1E36" stroke-width="3"/>`);
  parts.push(`<line x1="0" y1="-2" x2="0" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<line x1="${kmPx}" y1="-2" x2="${kmPx}" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<text x="${kmPx + 8}" y="7" font-size="11.5" font-weight="600" fill="#0E1E36" class="mono">2 km</text>`);
  parts.push(`</g>`);

  // OSM attribution pill
  parts.push(`<g transform="translate(${W - 216}, ${mapTop + mapH - 28})">`);
  parts.push(`<rect x="0" y="0" width="204" height="22" rx="4" fill="#FFFFFF" fill-opacity="0.92" stroke="#D5DCE4" stroke-width="1"/>`);
  parts.push(`<text x="102" y="14.5" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">© OpenStreetMap contributors</text>`);
  parts.push(`</g>`);

  // Header Bar with Official Metro İstanbul M emblem
  parts.push(`<rect x="0" y="0" width="${W}" height="${headerH}" fill="#0E1E36"/>`);
  parts.push(`<rect x="0" y="${headerH - 4}" width="${W}" height="4" fill="${c.M2}"/>`);
  parts.push(`<rect x="24" y="20" width="40" height="40" rx="7" fill="#FFFFFF"/>`);
  parts.push(`<g transform="translate(31.5, 23.7) scale(0.525)">`);
  parts.push(`  <polygon fill="#001E61" points="23.87 13.49 0 0 0 26.91 10.13 32.6 10.13 15.75 23.86 23.37 37.61 15.75 37.61 32.6 47.74 26.91 47.74 0 23.87 13.49"/>`);
  parts.push(`  <polygon fill="#021D49" points="23.87 13.49 23.87 23.36 37.61 15.75 37.61 32.6 47.74 26.91 47.74 0 23.87 13.49"/>`);
  parts.push(`  <polygon fill="#B2292E" points="47.74 34.43 23.87 47.72 0 34.43 0 46.05 23.87 59.67 47.74 46.05 47.74 34.43"/>`);
  parts.push(`  <polygon fill="#D7282F" points="23.87 47.72 0 34.43 0 46.05 23.87 59.67 23.87 47.72"/>`);
  parts.push(`</g>`);
  parts.push(`<rect x="78" y="24" width="48" height="32" rx="5" fill="${c.M2Badge}"/>`);
  parts.push(`<text x="102" y="46" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">M2</text>`);
  parts.push(`<text x="142" y="38" font-size="22" font-weight="700" fill="#FFFFFF">${escapeXml(t.lineTitle)} (${escapeXml(t.projectBadge)} · ${escapeXml(t.visionHeaderTag)})</text>`);

  const totalKm = fmtKmLang(geometry.meta.totalWithVisionM, state.lang);
  const ibbKm = fmtKmLang(geometry.meta.totalBranchM, state.lang);
  const visionKm = fmtKmLang(geometry.meta.visionExtensionM, state.lang);
  parts.push(`<text x="142" y="62" font-size="14" font-weight="500" fill="#CBD5E1">${escapeXml(t.routeSummary(stations.length, totalKm, ibbKm, visionKm))}</text>`);

  // Bottom 14-station Linear Strip Diagram inside SVG export (solid İBB + dashed Vision)
  const fy = mapTop + mapH;
  parts.push(`<rect x="0" y="${fy}" width="${W}" height="${footerH}" fill="#FFFFFF"/>`);
  parts.push(`<line x1="0" y1="${fy}" x2="${W}" y2="${fy}" stroke="#0E1E36" stroke-width="2.5"/>`);

  const stripLeft = 72;
  const stripRight = W - 72;
  const stripY = fy + 56;
  const stepX = (stripRight - stripLeft) / (stations.length - 1);
  const xCircir = stripLeft + stepX * 6;

  // Solid spine (Sanayi -> Çırçır)
  parts.push(`<line x1="${stripLeft}" y1="${stripY}" x2="${xCircir}" y2="${stripY}" stroke="${c.M2}" stroke-width="7.5" stroke-linecap="round"/>`);
  // Dashed spine (Çırçır -> Kirazlı)
  parts.push(`<line x1="${xCircir}" y1="${stripY}" x2="${stripRight}" y2="${stripY}" stroke="${c.M2}" stroke-width="7.5" stroke-dasharray="10 7"/>`);
  // Viaduct segment around Atlas Üniversitesi-Vadi (index 2)
  const vx1 = stripLeft + stepX * 1.6;
  const vx2 = stripLeft + stepX * 2.4;
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="#78350F" stroke-width="13"/>`);
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="${c.M2}" stroke-width="6.5"/>`);

  const badgeStyle = (line) => {
    switch (line) {
      case 'M1B': return [c.M1BBadge, '#FFFFFF'];
      case 'M2': return [c.M2Badge, '#FFFFFF'];
      case 'M3': return [c.M3, '#0E1E36'];
      case 'M7': return [c.M7, '#0E1E36'];
      case 'T4': return [c.T4, '#0E1E36'];
      case 'T5': return [c.T5Badge, '#FFFFFF'];
      case 'F3': return [c.F3Badge, '#FFFFFF'];
      default: return ['#475569', '#FFFFFF'];
    }
  };

  stations.forEach((st, i) => {
    const sx = stripLeft + stepX * i;
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    const isVision = st.status === 'vision';
    if (isViaduct) {
      parts.push(`<rect x="${sx - 30}" y="${stripY - 35}" width="60" height="18" rx="3" fill="#FEF3C7" stroke="#F59E0B"/>`);
      parts.push(`<text x="${sx}" y="${stripY - 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350F">${escapeXml(t.viaductChip)}</text>`);
    } else if (isVision) {
      parts.push(`<rect x="${sx - 26}" y="${stripY - 35}" width="52" height="18" rx="3" fill="#F0FDF4" stroke="#04783B" stroke-dasharray="3 2"/>`);
      parts.push(`<text x="${sx}" y="${stripY - 22}" text-anchor="middle" font-size="10" font-weight="700" fill="#04783B">${escapeXml(t.visionChip)}</text>`);
    }
    parts.push(`<circle cx="${sx}" cy="${stripY}" r="${isInterchange ? 9.5 : 7.5}" fill="#FFFFFF" stroke="${isInterchange ? '#0E1E36' : c.M2}" stroke-width="3.6" ${isVision && !isInterchange ? 'stroke-dasharray="4 2"' : ''}/>`);
    parts.push(`<text x="${sx}" y="${stripY + 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#0E1E36">${escapeXml(st.shortName || st.name)}</text>`);

    if (st.transfers.length > 0) {
      const pillW = 34;
      const gap = 4;
      const totalW = st.transfers.length * pillW + (st.transfers.length - 1) * gap;
      const startX = sx - totalW / 2;
      st.transfers.forEach((tr, ti) => {
        const [bg, fg] = badgeStyle(tr.line);
        const px = startX + ti * (pillW + gap);
        parts.push(`<rect x="${px.toFixed(1)}" y="${stripY + 35}" width="${pillW}" height="17" rx="3" fill="${bg}"/>`);
        parts.push(`<text x="${(px + pillW / 2).toFixed(1)}" y="${stripY + 47}" text-anchor="middle" font-size="10" font-weight="700" fill="${fg}">${escapeXml(tr.line)}</text>`);
      });
    }
  });

  parts.push(`</svg>`);

  const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, 'm2-sanayi-circir-kirazli-metro-map.svg');
  return { tilesFallback, tileCount: loadedTiles.length };
}
