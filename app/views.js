// Tampilan situs — sepuluh halaman yang dijangkau dari menu samping.
// Setiap halaman membaca angka dari data.js yang sama, jadi kartu, grafik,
// dan daftar transaksi selalu sepakat. Halaman yang bisa diedit menyimpan
// perubahannya di localStorage dan bisa dikembalikan ke angka awal.

import { FAMILY, ENVELOPES, TRANSACTIONS, TREND, TREND12, FUNDS, GOALS, DEBTS, BILLS, MARKET, WAGES, TIPS, rupiah, rupiahShort, pct, totals, groupTotals, alerts, simulateDebt, simulatePlan, payoffDate } from './data.js';
import { barChart, donutChart, progressBar } from './charts.js';

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pageTitle(title, sub) {
  return `<header class="page-head"><h1>${esc(title)}</h1><p>${sub}</p></header>`;
}

function moneyInput(value, attrs) {
  return `<input type="number" min="0" step="1000" value="${value}" ${attrs}>`;
}

export function renderRingkasan(state) {
  const t = totals();
  const groups = groupTotals();
  const al = alerts();
  const net12 = TREND12.reduce((s, r) => s + (r.income - r.spent), 0);
  const avgNet = Math.round(net12 / TREND12.length);
  const donut = donutChart([
    { label: 'Kebutuhan', value: groups[0].spent, color: '#276038' },
    { label: 'Keinginan', value: groups[1].spent, color: '#d97706' },
    { label: 'Tabungan & Dana', value: groups[2].spent, color: '#2f6f8f' },
  ], { centerTop: rupiahShort(t.spent), centerBottom: 'terpakai dari ' + rupiahShort(t.income) });
  const alertHtml = al.length === 0
    ? '<p class="ok-note">Semua amplop masih dalam batas bulan ini.</p>'
    : al.map((a) => a.level === 'over'
      ? `<li class="alert over"><strong>${esc(a.name)}</strong> jebol ${Math.round(a.pct)}% — lewat ${rupiah(a.over)} dari rencana.</li>`
      : `<li class="alert warn"><strong>${esc(a.name)}</strong> sudah ${Math.round(a.pct)}% — sisa sedikit sampai akhir bulan.</li>`).join('');
  return `
  ${pageTitle('Ringkasan November', 'Keluarga Hartono · Yogyakarta · semua angka dihitung dari transaksi yang sama di halaman Transaksi.')}
  <section class="cards">
    <article class="card big"><span class="label">Pemasukan</span><strong>${rupiah(t.income)}</strong><small>Gaji Andi ${rupiah(9200000)} + katering Sari ${rupiah(4800000)}</small></article>
    <article class="card big"><span class="label">Rencana amplop</span><strong>${rupiah(t.planned)}</strong><small>${rupiah(t.unassigned)} belum ditugaskan</small></article>
    <article class="card big"><span class="label">Terpakai (27 Nov)</span><strong>${rupiah(t.spent)}</strong><small>${t.usedPct.toFixed(1)}% dari rencana</small></article>
    <article class="card big good"><span class="label">Sisa kas</span><strong>${rupiah(t.cashLeft)}</strong><small>Rata-rata sisa 12 bulan: ${rupiah(avgNet)}/bulan</small></article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Ke mana uang pergi</h2>
      ${donut}
      <ul class="legend">
        ${groups.map((g, i) => `<li><span class="dot" style="background:${['#276038', '#d97706', '#2f6f8f'][i]}"></span>${esc(g.group)} — <strong>${rupiah(g.spent)}</strong> (${g.actualPct.toFixed(1)}% dari pemasukan, target ${g.targetPct}%)</li>`).join('')}
      </ul>
      <p class="note">Kebutuhan 56,9% — di atas target 50% karena KPR Rp2.850.000. Keinginan 19,5% dan tabungan 21,4% sudah di jalurnya.</p>
    </article>
    <article class="card">
      <h2>Enam bulan terakhir</h2>
      ${barChart(TREND)}
      <p class="legend-line"><span class="swatch" style="background:#276038"></span> Pemasukan &nbsp; <span class="swatch" style="background:#d97706"></span> Pengeluaran</p>
      <p class="note">November paling ketat tahun ini: selisih cuma Rp466.000. Lihat setahun penuh di <a href="#/kas">Arus Kas</a> — termasuk skenario kalau katering sepi.</p>
    </article>
  </section>
  <section class="card">
    <h2>Perlu perhatian</h2>
    <ul class="alerts">${alertHtml}</ul>
  </section>
  <section class="card">
    <h2>Mulai dari sini</h2>
    <p class="note">Keluarga Hartono memakai amplop zero-based: setiap rupiah pemasukan ditugaskan ke satu amplop sebelum bulan berjalan. Empat halaman baru di edisi ini: <a href="#/kas">Arus Kas 12 bulan</a> dengan skenario, <a href="#/utang">Utang &amp; Cicilan</a> dengan simulator snowball vs avalanche, <a href="#/tempo">Jatuh Tempo</a> tagihan November–Desember, dan <a href="#/harga">Harga &amp; Acuan</a> dengan harga pasar PIHPS dan UMK Yogyakarta 2026.</p>
  </section>`;
}


export function renderAmplop(state) {
  const t = totals();
  const groups = groupTotals();
  let html = pageTitle('Amplop', 'Tujuh belas amplop, tiga kelompok. Klik angka rencana untuk mengubahnya — perubahan tersimpan di peramban ini.');
  html += `<p class="note">Pemasukan ${rupiah(t.income)} · rencana ${rupiah(t.planned)} · belum ditugaskan <strong>${rupiah(t.unassigned)}</strong>. Amplop yang jebol ditandai merah; yang hampir penuh ditandai kuning.</p>`;
  for (let gi = 0; gi < ENVELOPES.length; gi += 1) {
    const g = ENVELOPES[gi];
    const gt = groups[gi];
    html += `<section class="card"><h2>${esc(g.group)} — ${rupiah(gt.spent)} dari ${rupiah(gt.planned)} <span class="muted">(${gt.actualPct.toFixed(1)}% pemasukan, target ${g.targetPct}%)</span></h2><p class="note">${esc(g.blurb)}</p><div class="env-list">`;
    for (const e of g.items) {
      const p = pct(e.spent, state.envelopePlan[e.id] ?? e.planned);
      const plan = state.envelopePlan[e.id] ?? e.planned;
      const cls = p > 100 ? 'over' : p >= 90 ? 'warn' : '';
      const remaining = plan - e.spent;
      html += `<article class="env ${cls}">
        <div class="env-head"><strong>${esc(e.name)}</strong><span class="env-pct">${Math.round(p)}%</span></div>
        ${e.note ? `<p class="env-note">${esc(e.note)}</p>` : ''}
        ${progressBar(e.spent / plan, p > 100 ? '#b91c1c' : p >= 90 ? '#d97706' : '#276038')}
        <div class="env-nums"><span>Terpakai <strong>${rupiah(e.spent)}</strong></span><span>Rencana ${moneyInput(plan, `data-env="${e.id}" aria-label="Rencana ${esc(e.name)}"`)}</span></div>
        <p class="env-left">${remaining >= 0 ? `Sisa ${rupiah(remaining)}` : `Jebol ${rupiah(-remaining)}`}</p>
      </article>`;
    }
    html += '</div></section>';
  }
  html += `<section class="card"><h2>Atur ulang</h2><p class="note">Perubahan rencana hanya tersimpan di peramban ini (localStorage). <button class="btn" id="reset-plans">Kembalikan ke rencana awal</button></p></section>`;
  return html;
}

export function renderKas(state) {
  const t = totals();
  const net12 = TREND12.reduce((s, r) => s + (r.income - r.spent), 0);
  const avgNet = Math.round(net12 / TREND12.length);
  const catering = 4800000;
  const scenarios = [
    { id: 'normal', name: 'Normal', income: t.income, note: 'Katering seperti November ini.' },
    { id: 'sepi', name: 'Katering sepi −20%', income: t.income - Math.round(catering * 0.2), note: 'Pesanan turun Rp960.000 — musim hujan, acara berkurang.' },
    { id: 'tambah', name: 'Tambah 2 pesanan', income: t.income + 900000, note: 'Dua pesanan arisan/syukuran ekstra, seperti di Tips.' },
  ];
  const sel = scenarios.find((s) => s.id === state.scenario) || scenarios[0];
  let html = pageTitle('Arus Kas 12 Bulan', 'Desember 2025 – November 2026. Sisa kas 12 bulan Rp' + net12.toLocaleString('id-ID') + ' — rata-rata ' + rupiah(avgNet) + ' per bulan.');
  html += `<section class="card"><h2>Pemasukan vs pengeluaran</h2>${barChart(TREND12)}<p class="legend-line"><span class="swatch" style="background:#276038"></span> Pemasukan &nbsp; <span class="swatch" style="background:#d97706"></span> Pengeluaran</p>
  <p class="note">Bulan paling tipis: <strong>Feb 2026</strong> (sisa ${rupiah(400000)}) — katering paling sepi tahun ini. Maret juga ketat karena Lebaran (sisa ${rupiah(500000)}): belanja naik, tapi pesanan katering Lebaran ikut naik. November 2026 ini kedua paling ketat (sisa ${rupiah(t.cashLeft)}).</p></section>`;
  html += `<section class="card"><h2>Skenario Desember</h2><p class="note">Pilih skenario — angka di bawah dihitung dari rencana amplop November (${rupiah(t.planned)}) dan sisa kas bulan ini.</p><div class="seg" role="group" aria-label="Skenario Desember">`;
  for (const s of scenarios) {
    html += `<button class="seg-btn${s.id === sel.id ? ' active' : ''}" data-scenario="${s.id}">${esc(s.name)}</button>`;
  }
  html += `</div><table class="tbl"><thead><tr><th>Skenario</th><th>Pemasukan</th><th>Rencana belanja</th><th>Sisa</th></tr></thead><tbody>`;
  for (const s of scenarios) {
    const left = s.income - t.planned;
    html += `<tr class="${s.id === sel.id ? 'picked' : ''}"><td><strong>${esc(s.name)}</strong><br><span class="muted">${esc(s.note)}</span></td><td>${rupiah(s.income)}</td><td>${rupiah(t.planned)}</td><td><strong>${rupiah(left)}</strong></td></tr>`;
  }
  html += `</tbody></table>`;
  if (sel.id === 'sepi') {
    html += `<div class="callout"><h3>Kalau katering sepi, apa yang dipotong?</h3><p>Defisit ${rupiah(t.planned - sel.income)} ditutup dari tiga tempat, berurutan: (1) amplop Makan di Luar dipotong ${rupiah(320000)} jadi 2× sebulan; (2) amplop Jajan &amp; Kopi dipotong ${rupiah(180000)}; (3) sisanya ${rupiah(t.planned - sel.income - 320000 - 180000)} diambil dari sisa kas November (${rupiah(t.cashLeft)}). Dana darurat dan cicilan KPR <strong>tidak</strong> disentuh — itu garis merah keluarga ini.</p></div>`;
  } else if (sel.id === 'tambah') {
    html += `<div class="callout good"><h3>Kalau tambah 2 pesanan</h3><p>Tambahan ${rupiah(900000)} sebaiknya langsung dibagi: ${rupiah(450000)} ke Dana Darurat (runway naik dari ${t.runway.toFixed(1)} ke ${((GOALS[0].saved + 450000) / t.essential).toFixed(1)} bulan) dan ${rupiah(450000)} ke Dana Cadangan Liburan. Jangan dibelanjakan dulu — Desember ada tagihan tahunan.</p></div>`;
  } else {
    html += `<div class="callout"><h3>Catatan Desember</h3><p>Tagihan Desember yang sudah dijadwalkan total ${rupiah(BILLS.filter((b) => b.d.startsWith('2026-12')).reduce((s, b) => s + b.amount, 0))} — lihat rincian tanggalnya di <a href="#/tempo">Jatuh Tempo</a>. Liburan sekolah berarti jajan anak naik; siapkan dari sisa kas, bukan dari dana darurat.</p></div>`;
  }
  html += '</section>';
  html += `<section class="card"><h2>Arus kas bulanan</h2><table class="tbl"><thead><tr><th>Bulan</th><th>Pemasukan</th><th>Pengeluaran</th><th>Sisa</th></tr></thead><tbody>`;
  for (const r of TREND12) {
    html += `<tr><td>${r.m} 2026</td><td>${rupiah(r.income)}</td><td>${rupiah(r.spent)}</td><td><strong>${rupiah(r.income - r.spent)}</strong></td></tr>`;
  }
  html += `</tbody><tfoot><tr><td><strong>12 bulan</strong></td><td><strong>${rupiah(TREND12.reduce((s, r) => s + r.income, 0))}</strong></td><td><strong>${rupiah(TREND12.reduce((s, r) => s + r.spent, 0))}</strong></td><td><strong>${rupiah(net12)}</strong></td></tr></tfoot></table></section>`;
  return html;
}


export function renderKalkulator(state) {
  const t = totals();
  const income = state.calcIncome ?? t.income;
  const groups = groupTotals();
  const rec = { need: income * 0.5, want: income * 0.3, save: income * 0.2 };
  const act = { need: groups[0].planned, want: groups[1].planned, save: groups[2].planned };
  const donut = donutChart([
    { label: 'Kebutuhan (rencana)', value: act.need, color: '#276038' },
    { label: 'Keinginan (rencana)', value: act.want, color: '#d97706' },
    { label: 'Tabungan (rencana)', value: act.save, color: '#2f6f8f' },
  ], { centerTop: rupiahShort(income), centerBottom: 'pemasukan' });
  function row(label, target, actual, color) {
    const diff = actual - target;
    const verdict = diff > 0 ? `kelebihan ${rupiah(diff)}` : diff < 0 ? `di bawah target ${rupiah(-diff)}` : 'tepat di target';
    return `<tr><td><span class="dot" style="background:${color}"></span> ${label}</td><td>${rupiah(target)}</td><td>${rupiah(actual)}</td><td>${pct(actual, income).toFixed(1)}%</td><td>${verdict}</td></tr>`;
  }
  return `
  ${pageTitle('Kalkulator 50/30/20', 'Aturan klasik: 50% kebutuhan, 30% keinginan, 20% tabungan. Ubah pemasukan untuk melihat targetnya bergerak.')}
  <section class="grid-2">
    <article class="card">
      <h2>Pemasukan bulanan</h2>
      <label class="field">Pemasukan (Rp)<br>${moneyInput(income, 'id="calc-income" aria-label="Pemasukan bulanan"')}</label>
      <p class="note">Angka awal ${rupiah(t.income)}: gaji Andi ${rupiah(9200000)} + katering Sari ${rupiah(4800000)}. Gaji Andi setara ${pct(9200000, WAGES.umkYogya).toFixed(2)}× UMK Kota Yogyakarta 2026 (${rupiah(WAGES.umkYogya)}) — lihat <a href="#/harga">Harga &amp; Acuan</a>.</p>
      ${donut}
    </article>
    <article class="card">
      <h2>Rencana vs target</h2>
      <table class="tbl"><thead><tr><th>Kelompok</th><th>Target</th><th>Rencana</th><th>%</th><th>Selisih</th></tr></thead><tbody>
        ${row('Kebutuhan (50%)', rec.need, act.need, '#276038')}
        ${row('Keinginan (30%)', rec.want, act.want, '#d97706')}
        ${row('Tabungan (20%)', rec.save, act.save, '#2f6f8f')}
      </tbody></table>
      <p class="note">Kebutuhan Hartono 56,9% — di atas 50% karena KPR. Itu wajar untuk keluarga yang sedang mencicil rumah: yang dijaga adalah tabungan tetap 20% lebih, dan keinginan ditekan di bawah 30%. Kalau pemasukan naik ke ${rupiah(16000000)}, kebutuhan turun ke ${pct(act.need, 16000000).toFixed(1)}% tanpa mengubah gaya hidup.</p>
    </article>
  </section>
  <section class="card">
    <h2>Cara keluarga ini memakainya</h2>
    <p class="note">Setiap gajian, Andi memindahkan uang ke tiga rekening terpisah sebelum belanja: kebutuhan, keinginan, tabungan. Amplop Tabungan &amp; Dana dibayar <strong>di awal bulan</strong>, bukan dari sisa. Kalau satu amplop jebol, uang diambil dari amplop keinginan lain — tidak pernah dari tabungan. Itulah kenapa dana darurat mereka sudah ${rupiah(GOALS[0].saved)} dan terus tumbuh.</p>
  </section>`;
}

export function renderUtang(state) {
  const t = totals();
  const extra = state.extraDebt ?? 0;
  const snow = [...DEBTS].sort((a, b) => a.balance - b.balance);
  const aval = [...DEBTS].sort((a, b) => b.rate - a.rate);
  const snowPlan = simulatePlan(snow, extra);
  const avalPlan = simulatePlan(aval, extra);
  const diff = snowPlan.interest - avalPlan.interest;
  let verdict;
  if (Math.abs(diff) < 250000) {
    verdict = `Selisih bunga kedua strategi cuma ${rupiah(Math.abs(diff))} selama ${snowPlan.months} bulan — praktis sama. Pilih yang membuatmu bertahan: snowball memberi kemenangan cepat (paylater lunas 4 bulan), avalanche paling hemat secara teori.`;
  } else if (diff < 0) {
    verdict = `Snowball lebih hemat ${rupiah(-diff)} bunga untuk keluarga ini — karena cicilan HP 0% lunas duluan dan cicilannya cepat bergulir ke motor.`;
  } else {
    verdict = `Avalanche lebih hemat ${rupiah(diff)} bunga untuk keluarga ini.`;
  }
  const base = simulatePlan(snow, 0);
  const savedMonths = base.months - snowPlan.months;
  const savedInterest = base.interest - Math.min(snowPlan.interest, avalPlan.interest);
  let html = pageTitle('Utang & Cicilan', 'Total utang ' + rupiah(DEBTS.reduce((s, d) => s + d.balance, 0)) + ' · cicilan minimum ' + rupiah(DEBTS.reduce((s, d) => s + d.payment, 0)) + '/bulan (' + pct(DEBTS.reduce((s, d) => s + d.payment, 0), t.income).toFixed(1) + '% pemasukan).');
  html += `<section class="card"><h2>Daftar utang</h2><table class="tbl"><thead><tr><th>Utang</th><th>Sisa</th><th>Bunga/thn</th><th>Cicilan/bln</th><th>Kalau minimum saja</th></tr></thead><tbody>`;
  for (const d of DEBTS) {
    const s = simulateDebt(d);
    html += `<tr><td><strong>${esc(d.name)}</strong><br><span class="muted">${esc(d.note)}</span></td><td>${rupiah(d.balance)}</td><td>${(d.rate * 100).toFixed(1).replace('.', ',')}%</td><td>${rupiah(d.payment)}</td><td>${s.months} bulan (${payoffDate(s.months)}), bunga ${rupiah(s.interest)}</td></tr>`;
  }
  html += `</tbody></table><p class="note">KPR mendominasi: ${pct(DEBTS[0].balance, DEBTS.reduce((s, d) => s + d.balance, 0)).toFixed(1)}% dari total utang. Tiga utang kecil lunas dalam 14 bulan — setelah itu cicilan Rp785.000/bulan mereka bisa dialihkan ke KPR.</p></section>`;
  html += `<section class="card"><h2>Simulator pelunasan</h2>
  <label class="field">Dana ekstra per bulan (Rp)<br><input type="range" id="extra-debt" min="0" max="2000000" step="50000" value="${extra}" aria-label="Dana ekstra per bulan"> <strong id="extra-debt-val">${rupiah(extra)}</strong></label>
  <p class="note">Geser untuk melihat efeknya. Dana ekstra bisa datang dari Tips Hemat (potensi ${rupiah(TIPS.reduce((s, x) => s + x.save, 0))}/bulan) atau dari sisa kas.</p>
  <table class="tbl"><thead><tr><th>Strategi</th><th>Urutan lunas</th><th>Bulan sampai lunas</th><th>Total bunga</th></tr></thead><tbody>
    <tr><td><strong>Snowball</strong><br><span class="muted">Saldo terkecil dulu</span></td><td>${snow.map((d) => esc(d.name.split(' — ')[0])).join(' → ')}</td><td>${snowPlan.months} bulan (${payoffDate(snowPlan.months)})</td><td>${rupiah(snowPlan.interest)}</td></tr>
    <tr><td><strong>Avalanche</strong><br><span class="muted">Bunga tertinggi dulu</span></td><td>${aval.map((d) => esc(d.name.split(' — ')[0])).join(' → ')}</td><td>${avalPlan.months} bulan (${payoffDate(avalPlan.months)})</td><td>${rupiah(avalPlan.interest)}</td></tr>
  </tbody></table>
  <div class="callout"><h3>Kesimpulan simulator</h3><p>${esc(verdict)}</p>${extra > 0 ? `<p>Dengan tambahan ${rupiah(extra)}/bulan: lunas ${savedMonths} bulan lebih cepat dan hemat ${rupiah(savedInterest)} bunga dibanding hanya bayar minimum.</p>` : '<p>Coba geser dana ekstra ke Rp500.000 — lihat berapa bulan dan berapa bunga yang terpangkas.</p>'}</div></section>`;
  return html;
}

export function renderTempo(state) {
  const nov = BILLS.filter((b) => b.d.startsWith('2026-11'));
  const dec = BILLS.filter((b) => b.d.startsWith('2026-12'));
  const sum = (rows) => rows.reduce((s, b) => s + b.amount, 0);
  function rows(list) {
    return list.map((b) => {
      const key = `${b.d}|${b.name}`;
      const paid = state.paidBills[key] ?? b.paid;
      const dateStr = new Date(b.d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
      return `<tr class="${paid ? 'done' : ''}"><td>${dateStr}</td><td>${esc(b.name)}</td><td>${rupiah(b.amount)}</td><td><button class="btn small" data-bill="${esc(key)}">${paid ? 'Sudah dibayar ✓' : 'Tandai dibayar'}</button></td></tr>`;
    }).join('');
  }
  const decUnpaid = dec.filter((b) => !(state.paidBills[`${b.d}|${b.name}`] ?? b.paid)).reduce((s, b) => s + b.amount, 0);
  return `
  ${pageTitle('Jatuh Tempo', 'Semua tagihan yang sudah pasti tanggalnya — November yang sudah dibayar, Desember yang menunggu.')}
  <section class="grid-2">
    <article class="card"><h2>November 2026 — sudah dibayar</h2><p class="note">Total ${rupiah(sum(nov))}. Semua lunas tepat waktu bulan ini.</p>
      <table class="tbl"><thead><tr><th>Tanggal</th><th>Tagihan</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>${rows(nov)}</tbody></table></article>
    <article class="card"><h2>Desember 2026 — menunggu</h2><p class="note">Total ${rupiah(sum(dec))} · masih menunggu ${rupiah(decUnpaid)}. Klik untuk menandai dibayar — tersimpan di peramban ini.</p>
      <table class="tbl"><thead><tr><th>Tanggal</th><th>Tagihan</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>${rows(dec)}</tbody></table></article>
  </section>
  <section class="card"><h2>Kenapa tanggal penting</h2><p class="note">KPR jatuh tempo tanggal 1 — sehari setelah gajian Andi, jadi tidak pernah telat. Dana darurat disetor tanggal 24, setelah semua tagihan lain beres. Emas dibeli tanggal 25, saat toko emas langganan memberi harga terbaik di akhir bulan. Pola ini yang membuat keluarga ini tidak pernah kena denda keterlambatan sepanjang 2026.</p></section>`;
}


export function renderDana(state) {
  const t = totals();
  let html = pageTitle('Dana Darurat & Tujuan', 'Dana darurat ' + rupiah(GOALS[0].saved) + ' = ' + t.runway.toFixed(1) + ' bulan kebutuhan pokok. Target 6 bulan.');
  html += `<section class="card"><h2>Dana cadangan</h2><p class="note">Iuran bulanan keempat dana ini dijumlahkan tepat ke amplop Dana Cadangan (${rupiah(850000)}/bulan). Tujuannya: biaya besar yang sudah pasti datang tidak pernah menggerus dana darurat.</p><div class="grid-2">`;
  for (const f of FUNDS) {
    html += `<article class="fund"><div class="fund-head"><strong>${esc(f.name)}</strong><span>${rupiah(f.saved)} / ${rupiah(f.target)}</span></div>${progressBar(f.saved / f.target, '#2f6f8f')}<p class="note">Iuran ${rupiah(f.monthly)}/bulan · ${Math.round((f.saved / f.target) * 100)}% · jatuh tempo ${esc(f.due)}</p></article>`;
  }
  html += '</div></section>';
  html += '<section class="card"><h2>Target tabungan</h2>';
  for (const g of GOALS) {
    html += `<article class="goal"><div class="fund-head"><strong>${esc(g.name)}</strong><span>${rupiah(g.saved)} / ${rupiah(g.target)} (${Math.round((g.saved / g.target) * 100)}%)</span></div>${progressBar(g.saved / g.target)}<p class="note">${esc(g.note)}</p></article>`;
  }
  html += `<p class="note">Runway dana darurat: ${rupiah(GOALS[0].saved)} ÷ kebutuhan pokok ${rupiah(t.essential)} = <strong>${t.runway.toFixed(1)} bulan</strong>. Kalau Andi dan Sari sama-sama kehilangan pemasukan besok, keluarga ini bertahan ${t.runway.toFixed(1)} bulan tanpa mengubah gaya hidup — dan lebih lama kalau amplop keinginan dipangkas dulu.</p></section>`;
  return html;
}

export function renderTransaksi(state) {
  const t = totals();
  const all = state.transactions;
  const q = (state.filter || '').toLowerCase();
  const cat = state.filterCat || 'semua';
  const shown = all.filter((tx) => {
    const okQ = !q || tx.desc.toLowerCase().includes(q);
    const okC = cat === 'semua' || (cat === 'pemasukan' ? tx.amount > 0 : tx.cat === cat);
    return okQ && okC;
  });
  const inc = all.filter((x) => x.amount > 0).reduce((s, x) => s + x.amount, 0);
  const out = all.filter((x) => x.amount < 0).reduce((s, x) => s + x.amount, 0);
  const envNames = {};
  for (const g of ENVELOPES) for (const e of g.items) envNames[e.id] = e.name;
  let html = pageTitle('Transaksi', `${all.length} transaksi November 2026 · pemasukan ${rupiah(inc)} · pengeluaran ${rupiah(-out)} · selisih ${rupiah(inc + out)}.`);
  html += `<section class="card"><h2>Tambah transaksi</h2>
  <form id="add-tx" class="form-row">
    <label>Tanggal <input type="date" id="tx-date" value="2026-11-27" required></label>
    <label>Keterangan <input type="text" id="tx-desc" placeholder="cth: Belanja pasar" required maxlength="80"></label>
    <label>Amplop <select id="tx-cat">${Object.entries(envNames).map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('')}<option value="pemasukan">Pemasukan</option></select></label>
    <label>Jumlah (Rp, negatif = keluar) <input type="number" id="tx-amount" step="1000" placeholder="-150000" required></label>
    <button class="btn" type="submit">Tambah</button>
  </form>
  <p class="note">Transaksi yang ditambahkan masuk ke daftar di bawah dan tersimpan di peramban ini. <button class="btn" id="reset-tx">Kembalikan ke 32 transaksi awal</button> <button class="btn" id="export-csv">Unduh CSV</button> <button class="btn" id="export-json">Unduh JSON</button></p></section>`;
  html += `<section class="card"><h2>Daftar transaksi</h2>
  <div class="form-row"><label>Cari <input type="search" id="tx-search" placeholder="cth: pasar, katering, PLN" value="${esc(state.filter || '')}"></label>
  <label>Amplop <select id="tx-filter-cat"><option value="semua">Semua</option><option value="pemasukan"${cat === 'pemasukan' ? ' selected' : ''}>Pemasukan</option>${Object.entries(envNames).map(([id, n]) => `<option value="${id}"${cat === id ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div>
  <table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Amplop</th><th>Jumlah</th><th></th></tr></thead><tbody>`;
  for (const tx of shown) {
    const label = tx.amount > 0 ? 'Pemasukan' : (envNames[tx.cat] || tx.cat);
    html += `<tr><td>${esc(tx.d)}</td><td>${esc(tx.desc)}</td><td>${esc(label)}</td><td class="${tx.amount > 0 ? 'in' : 'out'}">${rupiah(tx.amount)}</td><td>${tx.user ? `<button class="btn small" data-del-tx="${esc(tx.id)}">Hapus</button>` : ''}</td></tr>`;
  }
  html += `</tbody></table><p class="note">Menampilkan ${shown.length} dari ${all.length} transaksi. Jumlah pengeluaran per amplop di sini sama persis dengan angka di halaman Amplop — keduanya dihitung dari daftar yang sama.</p></section>`;
  return html;
}

export function renderHarga(state) {
  const t = totals();
  const marketCost = MARKET.items.reduce((s, i) => s + i.price * i.usage, 0);
  const pasarSpent = ENVELOPES[0].items.find((e) => e.id === 'pasar').spent;
  let html = pageTitle('Harga & Acuan', 'Harga yang dipakai keluarga ini untuk mengecek belanja — bukan perkiraan, tapi harga resmi dan upah resmi 2026.');
  html += `<section class="card"><h2>Harga pasar — ${esc(MARKET.source)}</h2>
  <table class="tbl"><thead><tr><th>Bahan</th><th>Harga</th><th>Pemakaian/bulan</th><th>Biaya/bulan</th></tr></thead><tbody>`;
  for (const i of MARKET.items) {
    html += `<tr><td>${esc(i.name)}${i.note ? ` <span class="muted">(${esc(i.note)})</span>` : ''}</td><td>${rupiah(i.price)}/${esc(i.unit)}</td><td>${i.usage} ${esc(i.unit)}</td><td>${rupiah(i.price * i.usage)}</td></tr>`;
  }
  html += `</tbody><tfoot><tr><td><strong>Enam bahan pokok ini</strong></td><td></td><td></td><td><strong>${rupiah(marketCost)}</strong></td></tr></tfoot></table>
  <p class="note">Enam bahan pokok di atas ${rupiah(marketCost)}/bulan menurut harga PIHPS — sementara amplop Belanja Pasar terpakai ${rupiah(pasarSpent)}. Selisih ${rupiah(pasarSpent - marketCost)} adalah sayur, buah, bumbu, dan lauk lain yang tidak ada di daftar PIHPS. Kalau harga beras naik Rp1.000/kg, belanja keluarga ini naik ${rupiah(25000)}/bulan.</p></section>`;
  html += `<section class="card"><h2>Acuan upah Yogyakarta 2026</h2>
  <table class="tbl"><thead><tr><th>Acuan</th><th>Nilai</th><th>Catatan</th></tr></thead><tbody>
  <tr><td><strong>UMK Kota Yogyakarta 2026</strong></td><td>${rupiah(WAGES.umkYogya)}</td><td>Keputusan Gubernur DIY No. 443 Tahun 2025; naik 6,5% dari Rp2.655.041.</td></tr>
  <tr><td><strong>UMP DIY 2026</strong></td><td>${rupiah(WAGES.umpDIY)}</td><td>Upah minimum provinsi.</td></tr>
  <tr><td><strong>Gaji Andi</strong></td><td>${rupiah(WAGES.gajiAndi)}</td><td>${pct(WAGES.gajiAndi, WAGES.umkYogya).toFixed(2)}× UMK Kota Yogyakarta — staf gudang dengan 6 tahun pengalaman.</td></tr>
  <tr><td><strong>Katering Sari</strong></td><td>${rupiah(4800000)}</td><td>${pct(4800000, WAGES.umkYogya).toFixed(2)}× UMK — penghasilan usaha, naik-turun tiap bulan.</td></tr>
  </tbody></table>
  <p class="note">BPJS Kesehatan kelas 3 iurannya Rp35.000/orang/bulan — Rp140.000 untuk keluarga empat orang. Keluarga Hartono <strong>belum</strong> terdaftar; kalau mendaftar, Rp140.000 itu diambil dari amplop Jajan &amp; Kopi yang bulan ini masih sisa ${rupiah(320000 - 295000)}. Ini dicatat jujur di sini, bukan disembunyikan.</p></section>`;
  return html;
}

export function renderTips(state) {
  const total = TIPS.reduce((s, x) => s + x.save, 0);
  const t = totals();
  let html = pageTitle('Tips Hemat', 'Delapan langkah yang spesifik untuk keluarga ini — total potensi ' + rupiah(total) + '/bulan, hampir sama dengan sisa kas bulan ini (' + rupiah(t.cashLeft) + ').');
  html += '<section class="grid-2">';
  for (const tip of TIPS) {
    html += `<article class="card tip"><h2>${esc(tip.title)}</h2><p class="save">${tip.save > 0 ? 'Hemat ±' + rupiah(tip.save) + '/bulan' : 'Bukan soal hemat — soal jujur'}</p><p>${esc(tip.body)}</p></article>`;
  }
  html += '</section>';
  html += `<section class="card"><h2>Kalau semua dijalankan</h2><p class="note">Potensi ${rupiah(total)}/bulan. Dipakai untuk apa? Urutan keluarga ini: pertama tutup jebolan Makan di Luar (${rupiah(70000)}) dan PLN (${rupiah(27000)}), lalu tambah dana ekstra pelunasan utang di <a href="#/utang">Utang &amp; Cicilan</a> — Rp500.000/bulan memangkas 20 bulan cicilan. Sisanya masuk Dana Darurat sampai runway 6 bulan tercapai.</p></section>`;
  return html;
}

export const VIEWS = {
  ringkasan: renderRingkasan,
  amplop: renderAmplop,
  kas: renderKas,
  kalkulator: renderKalkulator,
  utang: renderUtang,
  tempo: renderTempo,
  dana: renderDana,
  transaksi: renderTransaksi,
  harga: renderHarga,
  tips: renderTips,
};

export const NAV = [
  ['ringkasan', 'Ringkasan'],
  ['amplop', 'Amplop'],
  ['kas', 'Arus Kas'],
  ['kalkulator', 'Kalkulator 50/30/20'],
  ['utang', 'Utang & Cicilan'],
  ['tempo', 'Jatuh Tempo'],
  ['dana', 'Dana & Tujuan'],
  ['transaksi', 'Transaksi'],
  ['harga', 'Harga & Acuan'],
  ['tips', 'Tips Hemat'],
];

export function render(view, state) {
  const fn = VIEWS[view] || renderRingkasan;
  return fn(state);
}
