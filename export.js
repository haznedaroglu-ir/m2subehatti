/**
 * Publication-grade PNG (2x canvas composite of active tiles + Metro İstanbul vector overlay)
 * and standalone vector SVG exporter for M2 Sanayi Mahallesi - Çırçır (+ Göztepe Vision).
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

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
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
 * Deterministic collision-free label placement for PNG and SVG exports.
 * Evaluates preferred and alternate placements around each station, penalizing
 * overlaps with previously placed labels, station markers, and map edges.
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

  // Place longest / trickiest labels first (or station order with collision scoring)
  items.forEach((it) => {
    const slots = dirOrderMap[it.preferredDir || 'top'] || dirOrderMap.top;
    let best = null;
    let bestScore = Infinity;

    slots.forEach((slot, slotIdx) => {
      const cand = candidateRect(it, slot);
      let score = slotIdx * 12 + (cand.leader ? 22 : 0);

      // Penalize clipping outside map frame
      if (cand.x < bounds.left + 6) score += 2000 + (bounds.left + 6 - cand.x) * 40;
      if (cand.x + cand.w > bounds.right - 6) score += 2000 + (cand.x + cand.w - (bounds.right - 6)) * 40;
      if (cand.y < bounds.top + 6) score += 2000 + (bounds.top + 6 - cand.y) * 40;
      if (cand.y + cand.h > bounds.bottom - 6) score += 2000 + (cand.y + cand.h - (bounds.bottom - 6)) * 40;

      // Strongly penalize overlapping any placed label
      placed.forEach((p) => {
        if (rectsOverlap(cand, p.rect, 5)) {
          score += 5000 + rectOverlapArea(cand, p.rect, 5) * 20;
        }
      });

      // Strongly penalize overlapping any station dot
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

export async function exportMapPNG({ map, geometry, stations, contextStations, state, t }) {
  const size = map.getSize();
  const scale = 2;
  const headerH = 68;
  const footerH = 46;
  const width = Math.max(960, size.x);
  const height = Math.max(520, size.y);

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = (height + headerH + footerH) * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  ctx.fillStyle = '#E8EEF3';
  ctx.fillRect(0, headerH, width, height);

  let tilesDrawn = 0;
  let corsFallback = false;
  const mapRect = map.getContainer().getBoundingClientRect();
  const tileImgs = map.getContainer().querySelectorAll('.leaflet-tile-loaded');

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, headerH, width, height);
  ctx.clip();

  tileImgs.forEach((img) => {
    if (!img.complete || img.naturalWidth === 0) return;
    const r = img.getBoundingClientRect();
    const dx = r.left - mapRect.left;
    const dy = r.top - mapRect.top + headerH;
    try {
      ctx.drawImage(img, dx, dy, r.width, r.height);
      tilesDrawn += 1;
    } catch {
      corsFallback = true;
    }
  });

  try {
    canvas.toDataURL('image/png', 0.1);
  } catch {
    corsFallback = true;
    ctx.clearRect(0, headerH, width, height);
    ctx.fillStyle = '#F2F5F8';
    ctx.fillRect(0, headerH, width, height);
  }

  const project = ([lat, lon]) => {
    const pt = map.latLngToContainerPoint([lat, lon]);
    return [pt.x, pt.y + headerH];
  };

  const drawPolyline = (coords, color, lineWidth, alpha = 1, dash = [], cap = 'round') => {
    if (!coords || coords.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = cap;
    ctx.lineJoin = 'round';
    ctx.setLineDash(dash);
    ctx.beginPath();
    coords.forEach((c, idx) => {
      const [x, y] = project(c);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();
  };

  const c = geometry.colors;

  if (state.showContext) {
    drawPolyline(geometry.tracks.m2Trunk, '#FFFFFF', 7, 0.85);
    drawPolyline(geometry.tracks.m2Trunk, c.M2, 4, 0.72);
    drawPolyline(geometry.tracks.m7, '#FFFFFF', 7, 0.85);
    drawPolyline(geometry.tracks.m7, c.M7, 4.5, 0.85);
    drawPolyline(geometry.tracks.t4, '#FFFFFF', 6.2, 0.85);
    drawPolyline(geometry.tracks.t4, c.T4, 3.8, 0.85);
    drawPolyline(geometry.tracks.t5, '#FFFFFF', 6, 0.85);
    drawPolyline(geometry.tracks.t5, c.T5, 3.8, 0.82);
    drawPolyline(geometry.tracks.f3, '#FFFFFF', 5.5, 0.85);
    drawPolyline(geometry.tracks.f3, c.F3, 3.4, 0.85);
  }

  // Primary İBB Project M2 Sanayi - Çırçır route (solid)
  drawPolyline(geometry.tracks.m2BranchExisting, '#FFFFFF', 10, 0.95);
  drawPolyline(geometry.tracks.m2BranchExisting, c.M2, 6, 1);
  drawPolyline(geometry.tracks.m2ExtFull, '#FFFFFF', 10.5, 0.95);
  drawPolyline(geometry.tracks.m2ExtFull, c.M2, 6.2, 1);

  // Vision Extension Çırçır - Göztepe (dashed M2 green over clean continuous halo)
  drawPolyline(geometry.tracks.m2VisionExt, '#FFFFFF', 9.2, 0.84, [], 'round');
  drawPolyline(geometry.tracks.m2VisionExt, c.M2, 5.8, 0.98, [12, 9], 'butt');

  // Cendere Viaduct deck & pier ticks
  if (state.showViaduct) {
    const vPts = geometry.tracks.m2ExtViaduct.map(project);
    drawPolyline(geometry.tracks.m2ExtViaduct, '#78350F', 14, 0.92);
    drawPolyline(geometry.tracks.m2ExtViaduct, '#FEF3C7', 10.5, 1);
    drawPolyline(geometry.tracks.m2ExtViaduct, c.M2, 6, 1);

    const ticks = computeViaductPierTicks(vPts, 11, 9);
    ctx.save();
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2;
    ticks.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });
    ctx.restore();

    [geometry.portals.east, geometry.portals.west].forEach((p) => {
      const [px, py] = project([p.lat, p.lon]);
      ctx.save();
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = '#0E1E36';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  if (state.showContext) {
    contextStations.forEach((st) => {
      const [x, y] = project([st.lat, st.lon]);
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = c[st.line] || '#475569';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  // 1. Draw all station markers first
  ctx.font = '700 11.5px "IBM Plex Sans", sans-serif';
  const labelInputs = [];

  stations.forEach((st) => {
    const [x, y] = project([st.lat, st.lon]);
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    const isVision = st.status === 'vision';
    const r = isInterchange ? 8 : 6.5;

    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = isInterchange ? '#0E1E36' : (isViaduct ? '#78350F' : c.M2);
    ctx.lineWidth = isInterchange ? 3.5 : 3;
    if (isVision && !isInterchange) ctx.setLineDash([4, 2.5]);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    if (isInterchange) {
      ctx.strokeStyle = c.M2;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r - 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (state.showLabels) {
      const tw = ctx.measureText(st.name).width;
      labelInputs.push({
        id: st.id,
        station: st,
        x,
        y,
        r,
        w: tw + 12,
        h: 21,
        preferredDir: st.labelDir || 'top'
      });
    }
  });

  // 2. Draw collision-free station labels above all tracks & dots
  if (state.showLabels && labelInputs.length) {
    const placedLabels = layoutExportLabels(labelInputs, {
      left: 8,
      right: width - 8,
      top: headerH + 8,
      bottom: headerH + height - 8
    });

    placedLabels.forEach(({ item, rect }) => {
      const st = item.station;
      const isViaduct = st.structure === 'viaduct';
      const isVision = st.status === 'vision';

      ctx.save();
      if (rect.leader) {
        const cx = Math.max(rect.x, Math.min(item.x, rect.x + rect.w));
        const cy = Math.max(rect.y, Math.min(item.y, rect.y + rect.h));
        ctx.strokeStyle = isViaduct ? '#92400E' : '#475569';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(item.x, item.y);
        ctx.lineTo(cx, cy);
        ctx.stroke();
      }

      drawRoundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 4);
      ctx.fillStyle = isViaduct ? '#FFFBEB' : (isVision ? '#F7FDF9' : '#FFFFFF');
      ctx.fill();
      ctx.strokeStyle = isViaduct ? '#92400E' : (isVision ? '#04783B' : '#0E1E36');
      ctx.lineWidth = 1.5;
      if (isVision) ctx.setLineDash([4, 2.5]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '700 11.5px "IBM Plex Sans", sans-serif';
      ctx.fillStyle = isViaduct ? '#78350F' : '#0E1E36';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.name, rect.x + rect.w / 2, rect.y + rect.h / 2 + 0.5);
      ctx.restore();
    });
  }

  ctx.restore();

  // Official Metro İstanbul Navy Header Bar
  ctx.fillStyle = '#0E1E36';
  ctx.fillRect(0, 0, width, headerH);
  ctx.fillStyle = c.M2;
  ctx.fillRect(0, headerH - 4, width, 4);

  // Official Metro İstanbul M emblem on crisp white badge
  drawRoundedRect(ctx, 15, 15, 34, 34, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.save();
  ctx.translate(21.4, 18.2);
  ctx.scale(21.2 / 47.74, 27.6 / 59.67);
  const drawPoly = (pts, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      if (i === 0) ctx.moveTo(pts[i], pts[i + 1]);
      else ctx.lineTo(pts[i], pts[i + 1]);
    }
    ctx.closePath();
    ctx.fill();
  };
  drawPoly([23.87, 13.49, 0, 0, 0, 26.91, 10.13, 32.6, 10.13, 15.75, 23.86, 23.37, 37.61, 15.75, 37.61, 32.6, 47.74, 26.91, 47.74, 0], '#001E61');
  drawPoly([23.87, 13.49, 23.87, 23.36, 37.61, 15.75, 37.61, 32.6, 47.74, 26.91, 47.74, 0], '#021D49');
  drawPoly([47.74, 34.43, 23.87, 47.72, 0, 34.43, 0, 46.05, 23.87, 59.67, 47.74, 46.05], '#B2292E');
  drawPoly([23.87, 47.72, 0, 34.43, 0, 46.05, 23.87, 59.67], '#D7282F');
  ctx.restore();

  drawRoundedRect(ctx, 58, 19, 40, 26, 4);
  ctx.fillStyle = c.M2Badge;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 14px "IBM Plex Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M2', 78, 33);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 17px "IBM Plex Sans", sans-serif';
  ctx.fillText(`${t.lineTitle} (${t.projectBadge} · ${t.visionHeaderTag})`, 110, 27);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 12px "IBM Plex Sans", sans-serif';
  const totalKm = fmtKmLang(geometry.meta.totalWithVisionM, state.lang);
  const ibbKm = fmtKmLang(geometry.meta.totalBranchM, state.lang);
  const visionKm = fmtKmLang(geometry.meta.visionExtensionM, state.lang);
  ctx.fillText(t.routeSummary(stations.length, totalKm, ibbKm, visionKm), 110, 47);

  // Bottom Legend Footer
  const fy = headerH + height;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, fy, width, footerH);
  ctx.strokeStyle = '#D5DCE4';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, fy + 0.5);
  ctx.lineTo(width, fy + 0.5);
  ctx.stroke();

  let cursorX = 18;
  const midY = fy + footerH / 2;
  ctx.textBaseline = 'middle';
  ctx.font = '600 11px "IBM Plex Sans", sans-serif';

  // Swatch 1: İBB Solid
  ctx.fillStyle = c.M2;
  ctx.fillRect(cursorX, midY - 3, 22, 6);
  ctx.fillStyle = '#0E1E36';
  ctx.fillText(t.legendM2, cursorX + 28, midY);
  cursorX += 28 + ctx.measureText(t.legendM2).width + 18;

  // Swatch 2: Vision Dashed
  ctx.save();
  ctx.strokeStyle = c.M2;
  ctx.lineWidth = 5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(cursorX, midY);
  ctx.lineTo(cursorX + 24, midY);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#0E1E36';
  ctx.fillText(t.legendVision, cursorX + 30, midY);
  cursorX += 30 + ctx.measureText(t.legendVision).width + 18;

  // Swatch 3: Viaduct
  ctx.fillStyle = '#78350F';
  ctx.fillRect(cursorX, midY - 5, 22, 10);
  ctx.fillStyle = c.M2;
  ctx.fillRect(cursorX, midY - 2.5, 22, 5);
  ctx.fillStyle = '#0E1E36';
  ctx.fillText(t.legendViaduct, cursorX + 28, midY);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#475569';
  ctx.font = '500 10.5px "IBM Plex Sans", sans-serif';
  ctx.fillText('© OpenStreetMap contributors', width - 16, midY);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, 'm2-sanayi-circir-goztepe-metro-map.png');
      }
      resolve({ corsFallback: corsFallback || tilesDrawn === 0 });
    }, 'image/png');
  });
}

export function exportMapSVG({ geometry, stations, contextStations, state, t }) {
  const W = 1800;
  const H = 1040;
  const headerH = 84;
  const footerH = 134;
  const mapTop = headerH;
  const mapH = H - headerH - footerH;
  const pad = 74;

  const allPts = [
    ...geometry.tracks.m2BranchExisting,
    ...geometry.tracks.m2ExtFull,
    ...geometry.tracks.m2VisionExt,
    ...(state.showContext ? geometry.tracks.f3 : [])
  ];
  let minLat = Infinity, maxLat = -Infinity, minLon = Infinity, maxLon = -Infinity;
  allPts.forEach(([lat, lon]) => {
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
  });

  minLat -= 0.008;
  maxLat += 0.008;
  minLon -= 0.011;
  maxLon += 0.011;

  const cosLat = Math.cos((41.08 * Math.PI) / 180);
  const geoW = (maxLon - minLon) * cosLat;
  const geoH = maxLat - minLat;
  const availW = W - pad * 2;
  const availH = mapH - pad * 2;
  const scale = Math.min(availW / geoW, availH / geoH);
  const drawW = geoW * scale;
  const drawH = geoH * scale;
  const offsetX = (W - drawW) / 2;
  const offsetY = mapTop + (mapH - drawH) / 2;

  const proj = ([lat, lon]) => [
    +(offsetX + (lon - minLon) * cosLat * scale).toFixed(1),
    +(offsetY + (maxLat - lat) * scale).toFixed(1)
  ];

  const toPath = (coords) =>
    coords.map((pt, i) => `${i === 0 ? 'M' : 'L'}${proj(pt).join(',')}`).join(' ');

  const c = geometry.colors;
  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`);
  parts.push(`<defs><clipPath id="mapClip"><rect x="0" y="${mapTop}" width="${W}" height="${mapH}"/></clipPath></defs>`);
  parts.push(`<style>
    text { font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .mono { font-family: "IBM Plex Mono", ui-monospace, monospace; }
  </style>`);

  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#F6F8FA"/>`);

  // Coordinate graticule
  parts.push(`<g clip-path="url(#mapClip)" stroke="#E2E8F0" stroke-width="1">`);
  for (let lon = 28.82; lon <= 29.04; lon += 0.02) {
    const [x] = proj([minLat, lon]);
    parts.push(`<line x1="${x}" y1="${mapTop}" x2="${x}" y2="${mapTop + mapH}"/>`);
  }
  for (let lat = 41.04; lat <= 41.12; lat += 0.01) {
    const [, y] = proj([lat, minLon]);
    parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
  }
  parts.push(`</g>`);

  parts.push(`<g clip-path="url(#mapClip)" fill="none" stroke-linecap="round" stroke-linejoin="round">`);

  if (state.showContext) {
    parts.push(`<path d="${toPath(geometry.tracks.m2Trunk)}" stroke="#FFFFFF" stroke-width="8.5" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m2Trunk)}" stroke="${c.M2}" stroke-width="4.2" opacity="0.65"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m7)}" stroke="#FFFFFF" stroke-width="8.5" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m7)}" stroke="${c.M7}" stroke-width="4.8" opacity="0.85"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t4)}" stroke="#FFFFFF" stroke-width="7.8" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t4)}" stroke="${c.T4}" stroke-width="4.2" opacity="0.85"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t5)}" stroke="#FFFFFF" stroke-width="7.5" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t5)}" stroke="${c.T5}" stroke-width="4" opacity="0.82"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.f3)}" stroke="#FFFFFF" stroke-width="7" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.f3)}" stroke="${c.F3}" stroke-width="3.6" opacity="0.85"/>`);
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

  // Scale Bar (2 km)
  const degPerKmLon = 1 / (111.32 * cosLat);
  const kmPx = +(2 * degPerKmLon * cosLat * scale).toFixed(1);
  parts.push(`<g transform="translate(36, ${mapTop + mapH - 36})">`);
  parts.push(`<rect x="-8" y="-16" width="${kmPx + 46}" height="32" rx="4" fill="#FFFFFF" stroke="#D5DCE4" stroke-width="1"/>`);
  parts.push(`<line x1="0" y1="4" x2="${kmPx}" y2="4" stroke="#0E1E36" stroke-width="3"/>`);
  parts.push(`<line x1="0" y1="-2" x2="0" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<line x1="${kmPx}" y1="-2" x2="${kmPx}" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<text x="${kmPx + 8}" y="7" font-size="11.5" font-weight="600" fill="#0E1E36" class="mono">2 km</text>`);
  parts.push(`</g>`);

  // Header Bar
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

  // Bottom 13-station Linear Strip Diagram inside SVG export (solid İBB + dashed Vision)
  const fy = mapTop + mapH;
  parts.push(`<rect x="0" y="${fy}" width="${W}" height="${footerH}" fill="#FFFFFF"/>`);
  parts.push(`<line x1="0" y1="${fy}" x2="${W}" y2="${fy}" stroke="#0E1E36" stroke-width="2.5"/>`);

  const stripLeft = 80;
  const stripRight = W - 80;
  const stripY = fy + 56;
  const stepX = (stripRight - stripLeft) / (stations.length - 1);
  const xCircir = stripLeft + stepX * 6;

  // Solid spine (Sanayi -> Çırçır)
  parts.push(`<line x1="${stripLeft}" y1="${stripY}" x2="${xCircir}" y2="${stripY}" stroke="${c.M2}" stroke-width="7.5" stroke-linecap="round"/>`);
  // Dashed spine (Çırçır -> Göztepe)
  parts.push(`<line x1="${xCircir}" y1="${stripY}" x2="${stripRight}" y2="${stripY}" stroke="${c.M2}" stroke-width="7.5" stroke-dasharray="10 7"/>`);
  // Viaduct segment around Atlas Üniversitesi-Vadi (index 2)
  const vx1 = stripLeft + stepX * 1.6;
  const vx2 = stripLeft + stepX * 2.4;
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="#78350F" stroke-width="13"/>`);
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="${c.M2}" stroke-width="6.5"/>`);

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
    parts.push(`<text x="${sx}" y="${stripY + 26}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0E1E36">${escapeXml(st.shortName || st.name)}</text>`);
    if (st.transfers.length > 0) {
      const tr = st.transfers[0];
      const bg = tr.line === 'M2' ? c.M2Badge : tr.line === 'M7' ? c.M7 : tr.line === 'T4' ? c.T4 : tr.line === 'T5' ? c.T5Badge : c.F3Badge;
      const fg = (tr.line === 'M7' || tr.line === 'T4') ? '#0E1E36' : '#FFFFFF';
      parts.push(`<rect x="${sx - 17}" y="${stripY + 35}" width="34" height="17" rx="3" fill="${bg}"/>`);
      parts.push(`<text x="${sx}" y="${stripY + 47}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${fg}">${escapeXml(tr.line)}</text>`);
    }
  });

  parts.push(`</svg>`);

  const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, 'm2-sanayi-circir-goztepe-metro-map.svg');
}
