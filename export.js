/**
 * Publication-grade PNG (2x canvas composite of active tiles + Metro İstanbul vector overlay)
 * and standalone vector SVG exporter for M2 Sanayi Mahallesi - Çırçır.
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

export async function exportMapPNG({ map, geometry, stations, contextStations, state, t }) {
  const size = map.getSize();
  const scale = 2;
  const headerH = 68;
  const footerH = 44;
  const width = Math.max(960, size.x);
  const height = Math.max(540, size.y);

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = (height + headerH + footerH) * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  // Base map surface
  ctx.fillStyle = '#E8EEF3';
  ctx.fillRect(0, headerH, width, height);

  // Composite loaded Leaflet tile images from DOM using exact screen bounding rects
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

  // Test if canvas got tainted by any tile
  try {
    canvas.toDataURL('image/png', 0.1);
  } catch {
    corsFallback = true;
    // Rebuild clean vector-only canvas without tainted tiles
    ctx.clearRect(0, headerH, width, height);
    ctx.fillStyle = '#F2F5F8';
    ctx.fillRect(0, headerH, width, height);
  }

  const project = ([lat, lon]) => {
    const pt = map.latLngToContainerPoint([lat, lon]);
    return [pt.x, pt.y + headerH];
  };

  const drawPolyline = (coords, color, lineWidth, alpha = 1, dash = []) => {
    if (!coords || coords.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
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

  // Context rail lines
  if (state.showContext) {
    drawPolyline(geometry.tracks.m2Trunk, '#FFFFFF', 7, 0.85);
    drawPolyline(geometry.tracks.m2Trunk, c.M2, 4, 0.72);
    drawPolyline(geometry.tracks.m7, '#FFFFFF', 7, 0.85);
    drawPolyline(geometry.tracks.m7, c.M7, 4.5, 0.85);
    drawPolyline(geometry.tracks.t5, '#FFFFFF', 6, 0.85);
    drawPolyline(geometry.tracks.t5, c.T5, 3.8, 0.82);
    drawPolyline(geometry.tracks.f3, '#FFFFFF', 5.5, 0.85);
    drawPolyline(geometry.tracks.f3, c.F3, 3.4, 0.85);
  }

  // Primary M2 Sanayi - Çırçır route
  drawPolyline(geometry.tracks.m2BranchExisting, '#FFFFFF', 10, 0.95);
  drawPolyline(geometry.tracks.m2BranchExisting, c.M2, 6, 1);

  drawPolyline(geometry.tracks.m2ExtFull, '#FFFFFF', 10.5, 0.95);
  drawPolyline(geometry.tracks.m2ExtFull, c.M2, 6.2, 1);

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

    // Tunnel portal badges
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

  // Context station dots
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

  // Main M2 branch stations + labels
  stations.forEach((st) => {
    const [x, y] = project([st.lat, st.lon]);
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    const r = isInterchange ? 8 : 6.5;

    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = isInterchange ? '#0E1E36' : (isViaduct ? '#78350F' : c.M2);
    ctx.lineWidth = isInterchange ? 3.5 : 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isInterchange) {
      ctx.strokeStyle = c.M2;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r - 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (state.showLabels) {
      ctx.font = '700 12px "IBM Plex Sans", sans-serif';
      const label = st.name;
      const tw = ctx.measureText(label).width;
      const padX = 7;
      const boxW = tw + padX * 2;
      const boxH = 22;
      let lx = x - boxW / 2;
      let ly = y - 32;
      if (st.labelDir === 'right') { lx = x + 13; ly = y - 11; }
      else if (st.labelDir === 'left') { lx = x - boxW - 13; ly = y - 11; }
      else if (st.labelDir === 'bottom') { lx = x - boxW / 2; ly = y + 13; }

      drawRoundedRect(ctx, lx, ly, boxW, boxH, 4);
      ctx.fillStyle = isViaduct ? '#FFFBEB' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isViaduct ? '#92400E' : '#0E1E36';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isViaduct ? '#78350F' : '#0E1E36';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + padX, ly + boxH / 2 + 0.5);
    }
    ctx.restore();
  });

  ctx.restore(); // End map clip

  // Official Metro İstanbul Navy Header Bar
  ctx.fillStyle = '#0E1E36';
  ctx.fillRect(0, 0, width, headerH);
  ctx.fillStyle = c.M2;
  ctx.fillRect(0, headerH - 4, width, 4);

  // Red M roundel
  ctx.fillStyle = '#C8102E';
  ctx.beginPath();
  ctx.arc(32, 32, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px "IBM Plex Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M', 32, 33);

  // M2 pill
  drawRoundedRect(ctx, 58, 19, 40, 26, 4);
  ctx.fillStyle = c.M2Badge;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 14px "IBM Plex Sans", sans-serif';
  ctx.fillText('M2', 78, 33);

  // Title + subtitle
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px "IBM Plex Sans", sans-serif';
  ctx.fillText(`${t.lineTitle} (${t.projectBadge})`, 110, 27);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 12px "IBM Plex Sans", sans-serif';
  const totalKm = (geometry.meta.totalBranchM / 1000).toFixed(2).replace('.', state.lang === 'tr' ? ',' : '.');
  const extKm = (geometry.meta.extensionM / 1000).toFixed(2).replace('.', state.lang === 'tr' ? ',' : '.');
  ctx.fillText(t.routeSummary(stations.length, totalKm, extKm), 110, 47);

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
  ctx.font = '600 11.5px "IBM Plex Sans", sans-serif';

  // Swatch 1: M2
  ctx.fillStyle = c.M2;
  ctx.fillRect(cursorX, midY - 3, 22, 6);
  ctx.fillStyle = '#0E1E36';
  ctx.fillText(t.legendM2, cursorX + 28, midY);
  cursorX += 28 + ctx.measureText(t.legendM2).width + 20;

  // Swatch 2: Viaduct
  ctx.fillStyle = '#78350F';
  ctx.fillRect(cursorX, midY - 5, 22, 10);
  ctx.fillStyle = c.M2;
  ctx.fillRect(cursorX, midY - 2.5, 22, 5);
  ctx.fillStyle = '#0E1E36';
  ctx.fillText(t.legendViaduct, cursorX + 28, midY);

  // Attribution right
  ctx.textAlign = 'right';
  ctx.fillStyle = '#475569';
  ctx.font = '500 11px "IBM Plex Sans", sans-serif';
  ctx.fillText('© OpenStreetMap contributors · Metro İstanbul Proje Görselleştirmesi', width - 16, midY);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, 'm2-seyrantepe-circir-metro-map.png');
      }
      resolve({ corsFallback: corsFallback || tilesDrawn === 0 });
    }, 'image/png');
  });
}

export function exportMapSVG({ geometry, stations, contextStations, state, t }) {
  const W = 1600;
  const H = 980;
  const headerH = 84;
  const footerH = 128;
  const mapTop = headerH;
  const mapH = H - headerH - footerH;
  const pad = 74;

  // Geographic projection fitted to all branch stations + context corridor
  const allPts = [
    ...geometry.tracks.m2BranchExisting,
    ...geometry.tracks.m2ExtFull,
    ...(state.showContext ? geometry.tracks.f3 : []),
    ...(state.showContext ? geometry.tracks.t5.slice(-30) : [])
  ];
  let minLat = Infinity, maxLat = -Infinity, minLon = Infinity, maxLon = -Infinity;
  allPts.forEach(([lat, lon]) => {
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
  });

  // Add slight geographic margin
  const latMargin = 0.006;
  const lonMargin = 0.009;
  minLat -= latMargin;
  maxLat += latMargin;
  minLon -= lonMargin;
  maxLon += lonMargin;

  // Aspect-corrected Web Mercator approximation at Istanbul latitude 41.09°N
  const cosLat = Math.cos((41.09 * Math.PI) / 180);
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

  // Clean cartographic background
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#F6F8FA"/>`);

  // Subtle coordinate graticule lines for real geographic map reference
  parts.push(`<g clip-path="url(#mapClip)" stroke="#E2E8F0" stroke-width="1">`);
  for (let lon = 28.92; lon <= 29.03; lon += 0.01) {
    const [x] = proj([minLat, lon]);
    parts.push(`<line x1="${x}" y1="${mapTop}" x2="${x}" y2="${mapTop + mapH}"/>`);
  }
  for (let lat = 41.07; lat <= 41.12; lat += 0.01) {
    const [, y] = proj([lat, minLon]);
    parts.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
  }
  parts.push(`</g>`);

  // Tracks group
  parts.push(`<g clip-path="url(#mapClip)" fill="none" stroke-linecap="round" stroke-linejoin="round">`);

  if (state.showContext) {
    parts.push(`<path d="${toPath(geometry.tracks.m2Trunk)}" stroke="#FFFFFF" stroke-width="9" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m2Trunk)}" stroke="${c.M2}" stroke-width="4.5" opacity="0.65"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m7)}" stroke="#FFFFFF" stroke-width="9" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.m7)}" stroke="${c.M7}" stroke-width="5" opacity="0.85"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t5)}" stroke="#FFFFFF" stroke-width="8" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.t5)}" stroke="${c.T5}" stroke-width="4.2" opacity="0.82"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.f3)}" stroke="#FFFFFF" stroke-width="7.5" opacity="0.9"/>`);
    parts.push(`<path d="${toPath(geometry.tracks.f3)}" stroke="${c.F3}" stroke-width="3.8" opacity="0.85"/>`);
  }

  // Primary M2 Sanayi - Çırçır route
  parts.push(`<path d="${toPath(geometry.tracks.m2BranchExisting)}" stroke="#FFFFFF" stroke-width="13"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2BranchExisting)}" stroke="${c.M2}" stroke-width="7.5"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2ExtFull)}" stroke="#FFFFFF" stroke-width="13"/>`);
  parts.push(`<path d="${toPath(geometry.tracks.m2ExtFull)}" stroke="${c.M2}" stroke-width="7.5"/>`);

  // Cendere Viaduct deck & structural pier ticks
  if (state.showViaduct) {
    const vPath = toPath(geometry.tracks.m2ExtViaduct);
    parts.push(`<path d="${vPath}" stroke="#78350F" stroke-width="17"/>`);
    parts.push(`<path d="${vPath}" stroke="#FEF3C7" stroke-width="13"/>`);
    parts.push(`<path d="${vPath}" stroke="${c.M2}" stroke-width="7.5"/>`);

    const vPts = geometry.tracks.m2ExtViaduct.map(proj);
    const ticks = computeViaductPierTicks(vPts, 12, 11);
    ticks.forEach(([x1, y1, x2, y2]) => {
      parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#78350F" stroke-width="2.2"/>`);
    });

    // Portal circles
    [geometry.portals.east, geometry.portals.west].forEach((p) => {
      const [px, py] = proj([p.lat, p.lon]);
      parts.push(`<circle cx="${px}" cy="${py}" r="7" fill="#FEF3C7" stroke="#0E1E36" stroke-width="2.4"/>`);
    });

    // Cendere Viaduct callout tag
    const [vx, vy] = proj([41.10018, 28.98085]);
    parts.push(`<g transform="translate(${vx - 98}, ${vy + 18})">`);
    parts.push(`<rect width="196" height="24" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5"/>`);
    parts.push(`<text x="98" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350F">${escapeXml(t.viaductMapBadge)}</text>`);
    parts.push(`</g>`);
  }

  // Context station dots + subtle names
  if (state.showContext) {
    contextStations.forEach((st) => {
      const [x, y] = proj([st.lat, st.lon]);
      parts.push(`<circle cx="${x}" cy="${y}" r="4.8" fill="#FFFFFF" stroke="${c[st.line] || '#475569'}" stroke-width="2.6"/>`);
      if (state.showLabels) {
        parts.push(`<text x="${x + 9}" y="${y + 4}" font-size="11" font-weight="600" fill="#475569">${escapeXml(st.name)}</text>`);
      }
    });
  }

  // Primary branch stations + Metro İstanbul pill labels
  stations.forEach((st) => {
    const [x, y] = proj([st.lat, st.lon]);
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    const r = isInterchange ? 10 : 8;

    parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${isInterchange ? '#0E1E36' : (isViaduct ? '#78350F' : c.M2)}" stroke-width="${isInterchange ? 4 : 3.5}"/>`);
    if (isInterchange) {
      parts.push(`<circle cx="${x}" cy="${y}" r="${r - 3.5}" fill="none" stroke="${c.M2}" stroke-width="2.4"/>`);
    }

    if (state.showLabels) {
      const approxW = st.name.length * 7.8 + 20;
      let lx = x - approxW / 2;
      let ly = y - 38;
      if (st.labelDir === 'right') { lx = x + 15; ly = y - 13; }
      else if (st.labelDir === 'left') { lx = x - approxW - 15; ly = y - 13; }
      else if (st.labelDir === 'bottom') { lx = x - approxW / 2; ly = y + 16; }

      parts.push(`<rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${approxW.toFixed(1)}" height="26" rx="4" fill="${isViaduct ? '#FFFBEB' : '#FFFFFF'}" stroke="${isViaduct ? '#92400E' : '#0E1E36'}" stroke-width="1.6"/>`);
      parts.push(`<text x="${(lx + approxW / 2).toFixed(1)}" y="${(ly + 17).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="${isViaduct ? '#78350F' : '#0E1E36'}">${escapeXml(st.name)}</text>`);
    }
  });

  parts.push(`</g>`);

  // Metric Scale Bar (1 km)
  const degPerKmLon = 1 / (111.32 * cosLat);
  const kmPx = +(degPerKmLon * cosLat * scale).toFixed(1);
  parts.push(`<g transform="translate(36, ${mapTop + mapH - 36})">`);
  parts.push(`<rect x="-8" y="-16" width="${kmPx + 42}" height="32" rx="4" fill="#FFFFFF" stroke="#D5DCE4" stroke-width="1"/>`);
  parts.push(`<line x1="0" y1="4" x2="${kmPx}" y2="4" stroke="#0E1E36" stroke-width="3"/>`);
  parts.push(`<line x1="0" y1="-2" x2="0" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<line x1="${kmPx}" y1="-2" x2="${kmPx}" y2="8" stroke="#0E1E36" stroke-width="2"/>`);
  parts.push(`<text x="${kmPx + 8}" y="7" font-size="11.5" font-weight="600" fill="#0E1E36" class="mono">1 km</text>`);
  parts.push(`</g>`);

  // Header Bar
  parts.push(`<rect x="0" y="0" width="${W}" height="${headerH}" fill="#0E1E36"/>`);
  parts.push(`<rect x="0" y="${headerH - 4}" width="${W}" height="4" fill="${c.M2}"/>`);
  parts.push(`<circle cx="44" cy="40" r="20" fill="#C8102E"/>`);
  parts.push(`<text x="44" y="47" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF">M</text>`);
  parts.push(`<rect x="78" y="24" width="48" height="32" rx="5" fill="${c.M2Badge}"/>`);
  parts.push(`<text x="102" y="46" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">M2</text>`);
  parts.push(`<text x="142" y="38" font-size="23" font-weight="700" fill="#FFFFFF">${escapeXml(t.lineTitle)} (${escapeXml(t.projectBadge)})</text>`);

  const totalKm = (geometry.meta.totalBranchM / 1000).toFixed(2).replace('.', state.lang === 'tr' ? ',' : '.');
  const extKm = (geometry.meta.extensionM / 1000).toFixed(2).replace('.', state.lang === 'tr' ? ',' : '.');
  parts.push(`<text x="142" y="62" font-size="14" font-weight="500" fill="#CBD5E1">${escapeXml(t.routeSummary(stations.length, totalKm, extKm))}</text>`);

  // Bottom Linear Metro İstanbul Strip Diagram inside SVG export!
  const fy = mapTop + mapH;
  parts.push(`<rect x="0" y="${fy}" width="${W}" height="${footerH}" fill="#FFFFFF"/>`);
  parts.push(`<line x1="0" y1="${fy}" x2="${W}" y2="${fy}" stroke="#0E1E36" stroke-width="2.5"/>`);

  const stripLeft = 110;
  const stripRight = W - 110;
  const stripY = fy + 56;
  const stepX = (stripRight - stripLeft) / (stations.length - 1);

  parts.push(`<line x1="${stripLeft}" y1="${stripY}" x2="${stripRight}" y2="${stripY}" stroke="${c.M2}" stroke-width="8" stroke-linecap="round"/>`);
  // Viaduct segment highlight around station index 2 (Atlas Üniversitesi-Vadi)
  const vx1 = stripLeft + stepX * 1.55;
  const vx2 = stripLeft + stepX * 2.45;
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="#78350F" stroke-width="14"/>`);
  parts.push(`<line x1="${vx1}" y1="${stripY}" x2="${vx2}" y2="${stripY}" stroke="${c.M2}" stroke-width="7"/>`);

  stations.forEach((st, i) => {
    const sx = stripLeft + stepX * i;
    const isInterchange = st.transfers.length > 0;
    const isViaduct = st.structure === 'viaduct';
    if (isViaduct) {
      parts.push(`<rect x="${sx - 34}" y="${stripY - 36}" width="68" height="19" rx="3" fill="#FEF3C7" stroke="#F59E0B"/>`);
      parts.push(`<text x="${sx}" y="${stripY - 23}" text-anchor="middle" font-size="11" font-weight="700" fill="#78350F">${escapeXml(t.viaductChip)}</text>`);
    }
    parts.push(`<circle cx="${sx}" cy="${stripY}" r="${isInterchange ? 10 : 8}" fill="#FFFFFF" stroke="${isInterchange ? '#0E1E36' : c.M2}" stroke-width="4"/>`);
    parts.push(`<text x="${sx}" y="${stripY + 28}" text-anchor="middle" font-size="13" font-weight="700" fill="#0E1E36">${escapeXml(st.name)}</text>`);
    if (st.transfers.length > 0) {
      const tr = st.transfers[0];
      const bg = tr.line === 'M2' ? c.M2Badge : tr.line === 'M7' ? c.M7 : tr.line === 'T5' ? c.T5Badge : c.F3Badge;
      const fg = tr.line === 'M7' ? '#0E1E36' : '#FFFFFF';
      parts.push(`<rect x="${sx - 18}" y="${stripY + 36}" width="36" height="18" rx="3" fill="${bg}"/>`);
      parts.push(`<text x="${sx}" y="${stripY + 49}" text-anchor="middle" font-size="11" font-weight="700" fill="${fg}">${escapeXml(tr.line)}</text>`);
    }
  });

  parts.push(`</svg>`);

  const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, 'm2-seyrantepe-circir-metro-map.svg');
}
