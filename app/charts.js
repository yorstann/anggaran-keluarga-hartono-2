// Grafik SVG buatan tangan untuk situs ini — tanpa pustaka luar.
// barChart: batang pemasukan vs pengeluaran per bulan.
// donutChart: pembagian 50/30/20 (rencana vs realisasi).

export function barChart(rows, opts = {}) {
  const width = opts.width || 720;
  const height = opts.height || 240;
  const padL = 52;
  const padR = 8;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent))) * 1.08;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const gap = innerW / rows.length;
  const barW = Math.min(26, (gap - 14) / 2);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang pemasukan dan pengeluaran per bulan" style="width:100%;height:auto;display:block">`;
  for (let i = 0; i <= 4; i += 1) {
    const y = padT + (innerH * i) / 4;
    const val = max * (1 - i / 4);
    svg += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e8dfc9" stroke-width="1"/><text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="10" fill="#8a7f68">Rp${(val / 1000000).toFixed(0)} jt</text>`;
  }
  rows.forEach((r, i) => {
    const cx = padL + gap * i + gap / 2;
    const hIn = (r.income / max) * innerH;
    const hOut = (r.spent / max) * innerH;
    svg += `<rect x="${cx - barW - 2}" y="${padT + innerH - hIn}" width="${barW}" height="${hIn}" rx="3" fill="#276038"><title>${r.m}: pemasukan ${r.income.toLocaleString('id-ID')}</title></rect>`;
    svg += `<rect x="${cx + 2}" y="${padT + innerH - hOut}" width="${barW}" height="${hOut}" rx="3" fill="#d97706"><title>${r.m}: pengeluaran ${r.spent.toLocaleString('id-ID')}</title></rect>`;
    svg += `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5c5344">${r.m}</text>`;
  });
  svg += '</svg>';
  return svg;
}

export function donutChart(segments, opts = {}) {
  const size = opts.size || 220;
  const stroke = opts.stroke || 26;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let offset = 0;
  let svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donat pembagian anggaran" style="width:${size}px;height:${size}px;display:block;margin:0 auto">`;
  svg += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#efe8d6" stroke-width="${stroke}"/>`;
  for (const seg of segments) {
    const len = (seg.value / total) * c;
    svg += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${stroke}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${seg.label}: ${seg.value.toLocaleString('id-ID')}</title></circle>`;
    offset += len;
  }
  svg += `<text x="50%" y="47%" text-anchor="middle" font-size="15" font-weight="700" fill="#1f2a1e">${opts.centerTop || ''}</text>`;
  svg += `<text x="50%" y="58%" text-anchor="middle" font-size="11" fill="#8a7f68">${opts.centerBottom || ''}</text>`;
  svg += '</svg>';
  return svg;
}

export function progressBar(frac, color = '#276038') {
  const p = Math.max(0, Math.min(100, frac * 100));
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p.toFixed(1)}%;background:${color}"></span></div>`;
}
