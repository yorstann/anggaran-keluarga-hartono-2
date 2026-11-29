// Anggaran Keluarga Hartono — data November 2026, Yogyakarta.
// Satu sumber angka untuk seluruh situs: pemasukan Rp14.000.000, rencana
// amplop Rp13.701.000, terpakai Rp13.534.000, sisa kas Rp466.000.
// Tiap transaksi di bawah dijumlahkan tepat ke angka per amplop di
// ENVELOPES, jadi kartu, donat, tren, dan daftar transaksi tidak pernah
// selisih satu sama lain.

export const FAMILY = {
  name: 'Keluarga Hartono',
  city: 'Yogyakarta',
  month: 'November 2026',
  members: 'Andi (staf gudang) · Sari (katering rumahan) · Raka (SMP) · Nisa (SD)',
  income: [
    { name: 'Gaji Andi — staf gudang', amount: 9200000 },
    { name: 'Katering Sari — pesanan bulan ini', amount: 4800000 },
  ],
};

// Amplop zero-based: setiap rupiah pemasukan ditugaskan ke satu amplop.
// planned = rencana di awal bulan, spent = realisasi sampai 27 November.
export const ENVELOPES = [
  {
    group: 'Kebutuhan',
    targetPct: 50,
    blurb: 'Yang wajib dibayar supaya rumah tetap jalan.',
    items: [
      { id: 'kpr', name: 'KPR BTN', planned: 2850000, spent: 2850000, note: 'Cicilan rumah, jatuh tempo tiap tanggal 1.' },
      { id: 'pln', name: 'Listrik PLN', planned: 485000, spent: 512000, note: 'Token + tagihan; bulan ini AC menyala lebih lama.' },
      { id: 'pdam', name: 'Air PDAM', planned: 152000, spent: 148000, note: '' },
      { id: 'indihome', name: 'Internet IndiHome', planned: 329000, spent: 329000, note: 'Paket 50 Mbps, dipakai Raka untuk belajar.' },
      { id: 'pasar', name: 'Belanja Pasar', planned: 2150000, spent: 1985000, note: 'Pasar Beringharjo, 5 kali belanja bulan ini.' },
      { id: 'transport', name: 'Transport & BBM', planned: 640000, spent: 610000, note: 'Bensin motor + parkir + tol.' },
      { id: 'spp', name: 'SPP & Sekolah', planned: 1180000, spent: 1180000, note: 'Raka Rp720.000 + Nisa Rp460.000.' },
      { id: 'pulsa', name: 'Pulsa & Kuota', planned: 185000, spent: 175000, note: 'Paket keluarga Telkomsel.' },
    ],
  },
  {
    group: 'Keinginan',
    targetPct: 30,
    blurb: 'Yang bikin hidup enak — dibatasi, bukan dihapus.',
    items: [
      { id: 'makan', name: 'Makan di Luar', planned: 850000, spent: 920000, note: 'Empat kali makan di luar; dua kali tidak direncanakan.' },
      { id: 'les', name: 'Les & Kursus', planned: 600000, spent: 600000, note: 'Les bahasa Inggris Raka, 4 pertemuan.' },
      { id: 'hiburan', name: 'Hiburan & Streaming', planned: 210000, spent: 195000, note: 'Netflix + Spotify keluarga.' },
      { id: 'pakaian', name: 'Pakaian', planned: 400000, spent: 385000, note: 'Seragam dan baju Nisa.' },
      { id: 'jajan', name: 'Jajan & Kopi', planned: 320000, spent: 295000, note: 'Kopi Andi + jajan anak.' },
      { id: 'iuran', name: 'Iuran RT & Arisan', planned: 350000, spent: 350000, note: 'Iuran RT Rp150.000 + arisan Rp200.000.' },
    ],
  },
  {
    group: 'Tabungan & Dana',
    targetPct: 20,
    blurb: 'Dibayar dulu ke diri sendiri, sebelum yang lain.',
    items: [
      { id: 'darurat', name: 'Dana Darurat', planned: 1500000, spent: 1500000, note: 'Disetor tanggal 24 ke deposito syariah.' },
      { id: 'cadangan', name: 'Dana Cadangan', planned: 850000, spent: 850000, note: 'Dibagi ke empat dana cadangan di bawah.' },
      { id: 'emas', name: 'Emas & Investasi', planned: 650000, spent: 650000, note: 'Emas 0,5 gram, 25 November.' },
    ],
  },
];

// Transaksi November 2026. amount > 0 pemasukan, < 0 pengeluaran.
// cat mengacu ke id amplop, atau 'pemasukan'.
export const TRANSACTIONS = [
  { d: '2026-11-01', desc: 'Gaji Andi Hartono', cat: 'pemasukan', amount: 9200000 },
  { d: '2026-11-01', desc: 'KPR BTN — cicilan rumah', cat: 'kpr', amount: -2850000 },
  { d: '2026-11-02', desc: 'Belanja pasar Minggu', cat: 'pasar', amount: -412000 },
  { d: '2026-11-03', desc: 'Katering: pesanan Bu Ratna', cat: 'pemasukan', amount: 1150000 },
  { d: '2026-11-04', desc: 'SPP Raka & Nisa', cat: 'spp', amount: -1180000 },
  { d: '2026-11-05', desc: 'IndiHome 50 Mbps', cat: 'indihome', amount: -329000 },
  { d: '2026-11-05', desc: 'Setor dana cadangan', cat: 'cadangan', amount: -850000 },
  { d: '2026-11-06', desc: 'Sate Klathak Pak Bari', cat: 'makan', amount: -185000 },
  { d: '2026-11-07', desc: 'Pulsa Telkomsel keluarga', cat: 'pulsa', amount: -175000 },
  { d: '2026-11-08', desc: 'Belanja pasar', cat: 'pasar', amount: -368000 },
  { d: '2026-11-09', desc: 'Belanja pasar', cat: 'pasar', amount: -390000 },
  { d: '2026-11-10', desc: 'PLN — token + tagihan', cat: 'pln', amount: -512000 },
  { d: '2026-11-10', desc: 'Iuran RT & arisan', cat: 'iuran', amount: -350000 },
  { d: '2026-11-11', desc: 'PDAM', cat: 'pdam', amount: -148000 },
  { d: '2026-11-12', desc: 'Katering: arisan RW', cat: 'pemasukan', amount: 980000 },
  { d: '2026-11-12', desc: 'Parkir & tol', cat: 'transport', amount: -95000 },
  { d: '2026-11-13', desc: 'Netflix & Spotify', cat: 'hiburan', amount: -195000 },
  { d: '2026-11-14', desc: 'Les bahasa Inggris Raka', cat: 'les', amount: -600000 },
  { d: '2026-11-15', desc: 'Bensin Pertalite', cat: 'transport', amount: -240000 },
  { d: '2026-11-16', desc: 'Belanja pasar', cat: 'pasar', amount: -370000 },
  { d: '2026-11-17', desc: 'Seragam & baju Nisa', cat: 'pakaian', amount: -385000 },
  { d: '2026-11-18', desc: 'Gudeg Yu Djum', cat: 'makan', amount: -210000 },
  { d: '2026-11-19', desc: 'Kopi & jajan', cat: 'jajan', amount: -180000 },
  { d: '2026-11-20', desc: 'Katering: syukuran Pak Dedi', cat: 'pemasukan', amount: 1320000 },
  { d: '2026-11-21', desc: 'Jajan anak', cat: 'jajan', amount: -115000 },
  { d: '2026-11-22', desc: 'Belanja pasar', cat: 'pasar', amount: -445000 },
  { d: '2026-11-23', desc: 'Bensin Pertalite', cat: 'transport', amount: -275000 },
  { d: '2026-11-24', desc: 'Transfer dana darurat', cat: 'darurat', amount: -1500000 },
  { d: '2026-11-25', desc: 'Emas 0,5 gram', cat: 'emas', amount: -650000 },
  { d: '2026-11-26', desc: 'Gudeg Yu Djum', cat: 'makan', amount: -330000 },
  { d: '2026-11-27', desc: 'Ayam geprek Bu Made', cat: 'makan', amount: -195000 },
  { d: '2026-11-27', desc: 'Katering: pesanan kantor', cat: 'pemasukan', amount: 1350000 },
];

// Tren enam bulan terakhir (rupiah). Dipakai grafik batang ringkasan.
export const TREND = [
  { m: 'Jun', income: 13100000, spent: 12400000 },
  { m: 'Jul', income: 13600000, spent: 12900000 },
  { m: 'Agu', income: 14200000, spent: 13100000 },
  { m: 'Sep', income: 13800000, spent: 12600000 },
  { m: 'Okt', income: 14500000, spent: 13200000 },
  { m: 'Nov', income: 14000000, spent: 13534000 },
];

// Arus kas 12 bulan terakhir (rupiah): Desember 2025 s.d. November 2026.
// Maret paling tipis karena Lebaran (20 Maret 2026): belanja naik, tapi
// pemasukan katering juga naik karena pesanan Lebaran. November di ujung
// sama persis dengan TREND di atas — satu angka, dua tampilan.
export const TREND12 = [
  { m: 'Des', income: 13400000, spent: 12900000 },
  { m: 'Jan', income: 13200000, spent: 12700000 },
  { m: 'Feb', income: 12900000, spent: 12500000 },
  { m: 'Mar', income: 13900000, spent: 13400000 },
  { m: 'Apr', income: 13500000, spent: 12800000 },
  { m: 'Mei', income: 14100000, spent: 13000000 },
  { m: 'Jun', income: 13100000, spent: 12400000 },
  { m: 'Jul', income: 13600000, spent: 12900000 },
  { m: 'Agu', income: 14200000, spent: 13100000 },
  { m: 'Sep', income: 13800000, spent: 12600000 },
  { m: 'Okt', income: 14500000, spent: 13200000 },
  { m: 'Nov', income: 14000000, spent: 13534000 },
];

// Dana cadangan (sinking funds): ditabung sedikit tiap bulan untuk biaya
// besar yang sudah pasti datang, supaya tidak menggerus dana darurat.
// Iuran bulanannya dijumlahkan tepat ke amplop Dana Cadangan: 150 + 250
// + 300 + 150 = Rp850.000.
export const FUNDS = [
  { name: 'Pajak Motor', monthly: 150000, target: 1800000, saved: 1350000, due: 'Mar 2027' },
  { name: 'Servis Mobil', monthly: 250000, target: 3000000, saved: 1900000, due: 'Jun 2027' },
  { name: 'Liburan Keluarga', monthly: 300000, target: 3600000, saved: 2100000, due: 'Des 2027' },
  { name: 'Baju Lebaran', monthly: 150000, target: 1800000, saved: 900000, due: 'Mar 2027' },
];

// Target tabungan jangka panjang. Dana darurat diukur juga sebagai runway:
// saldo dibagi kebutuhan pokok sebulan = berapa bulan keluarga bertahan.
export const GOALS = [
  { name: 'Dana Darurat', saved: 24750000, target: 47826000, note: 'Target 6 bulan kebutuhan pokok (Rp7.971.000 × 6). Disimpan di deposito syariah dan emas.' },
  { name: 'Umrah 2028', saved: 8400000, target: 60000000, note: 'Berangkat berdua, menabung Rp700.000/bulan dari katering.' },
  { name: 'Laptop Raka', saved: 2250000, target: 4500000, note: 'Untuk tugas sekolah; setengah jalan, target tercapai Februari 2027.' },
];

// Utang keluarga: sisa, bunga per tahun, cicilan minimum per bulan.
// Cicilan KPR sama persis dengan amplop KPR. Tiga cicilan kecil
// (Rp785.000/bulan) dibayar dari laba katering di luar amplop bulanan —
// ketiganya lunas sebelum Lebaran 2027, jadi tidak dijadikan amplop tetap.
export const DEBTS = [
  { id: 'kpr', name: 'KPR BTN — rumah', balance: 312000000, rate: 0.0675, payment: 2850000, note: 'Sisa ±14 tahun; bunga fixed 3 tahun pertama. Cicilannya = amplop KPR.' },
  { id: 'motor', name: 'Kredit Motor — Beat', balance: 4200000, rate: 0.216, payment: 350000, note: 'Sisa ±14× cicilan kalau dibayar minimum.' },
  { id: 'paylater', name: 'Paylater', balance: 850000, rate: 0.354, payment: 285000, note: 'Bunga 2,95% per bulan — paling mahal di daftar ini.' },
  { id: 'hp', name: 'Cicilan HP Raka — 0%', balance: 1800000, rate: 0, payment: 150000, note: 'Cicilan 0% 12 bulan, tanpa bunga — jangan dipercepat.' },
];

// Tagihan jatuh tempo: November (sudah terjadi) dan Desember (rencana).
// Jumlahnya sama dengan yang dibayar lewat amplop masing-masing.
export const BILLS = [
  { d: '2026-11-01', name: 'KPR BTN', amount: 2850000, paid: true },
  { d: '2026-11-04', name: 'SPP Raka & Nisa', amount: 1180000, paid: true },
  { d: '2026-11-05', name: 'Internet IndiHome', amount: 329000, paid: true },
  { d: '2026-11-05', name: 'Dana cadangan', amount: 850000, paid: true },
  { d: '2026-11-07', name: 'Pulsa & kuota', amount: 175000, paid: true },
  { d: '2026-11-10', name: 'Listrik PLN', amount: 512000, paid: true },
  { d: '2026-11-10', name: 'Iuran RT & arisan', amount: 350000, paid: true },
  { d: '2026-11-11', name: 'Air PDAM', amount: 148000, paid: true },
  { d: '2026-11-14', name: 'Les bahasa Inggris Raka', amount: 600000, paid: true },
  { d: '2026-11-24', name: 'Dana darurat', amount: 1500000, paid: true },
  { d: '2026-11-25', name: 'Emas 0,5 gram', amount: 650000, paid: true },
  { d: '2026-12-01', name: 'KPR BTN', amount: 2850000, paid: false },
  { d: '2026-12-04', name: 'SPP Raka & Nisa', amount: 1180000, paid: false },
  { d: '2026-12-05', name: 'Internet IndiHome', amount: 329000, paid: false },
  { d: '2026-12-05', name: 'Dana cadangan', amount: 850000, paid: false },
  { d: '2026-12-07', name: 'Pulsa & kuota', amount: 185000, paid: false },
  { d: '2026-12-10', name: 'Listrik PLN', amount: 495000, paid: false },
  { d: '2026-12-10', name: 'Iuran RT & arisan', amount: 350000, paid: false },
  { d: '2026-12-11', name: 'Air PDAM', amount: 152000, paid: false },
  { d: '2026-12-14', name: 'Les bahasa Inggris Raka', amount: 600000, paid: false },
  { d: '2026-12-24', name: 'Dana darurat', amount: 1500000, paid: false },
  { d: '2026-12-25', name: 'Emas 0,5 gram', amount: 650000, paid: false },
];

// Harga pasar acuan — PIHPS Bank Indonesia, 27 November 2026 (nasional).
// usage = pemakaian keluarga sebulan, supaya "belanja pasar" bisa dicek.
export const MARKET = {
  source: 'PIHPS Bank Indonesia, 27 November 2026 (nasional)',
  items: [
    { name: 'Beras medium I', price: 16700, unit: 'kg', usage: 25 },
    { name: 'Telur ayam ras', price: 28950, unit: 'kg', usage: 4 },
    { name: 'Minyak goreng curah', price: 20200, unit: 'liter', usage: 4 },
    { name: 'Daging ayam ras', price: 38300, unit: 'kg', usage: 6 },
    { name: 'Bawang merah', price: 40400, unit: 'kg', usage: 2, note: '25 Nov 2026' },
    { name: 'Gula pasir', price: 19650, unit: 'kg', usage: 3 },
  ],
};

// Acuan upah — Keputusan Gubernur DIY No. 443 Tahun 2025 (UMK) dan
// UMP DIY 2026, berlaku 1 Januari 2026.
export const WAGES = {
  umkYogya: 2827593,
  umpDIY: 2417495,
  gajiAndi: 9200000,
};

// Tips hemat yang spesifik untuk keluarga ini, dengan perkiraan dampaknya.
export const TIPS = [
  { title: 'Masak bekal 3× seminggu', save: 480000, body: 'Andi bawa bekal Senin–Rabu. Sekali makan siang di luar Rp35.000 × 12 hari kerja = Rp420.000–Rp480.000 yang kembali ke amplop.' },
  { title: 'Belanja pasar sebelum pukul 07.00', save: 250000, body: 'Sayur dan lauk masih segar dan lebih murah; bawa daftar belanja supaya tidak ada yang dibeli dua kali. Pasar Beringharjo tutup lebih murah di jam pertama.' },
  { title: 'Makan di luar dibatasi 2× sebulan', save: 320000, body: 'Bulan ini sudah 4× dan jebol Rp70.000 dari amplop. Dua kali sebulan, maksimal Rp150.000 sekali, mengembalikan sekitar Rp320.000.' },
  { title: 'AC mati pukul 22.00, ganti kipas', save: 120000, body: 'Tagihan PLN bulan ini Rp512.000, melewati amplop Rp485.000. Mematikan AC lebih awal memangkas pemakaian malam sekitar seperempat.' },
  { title: 'Paket keluarga, bukan pulsa satuan', save: 60000, body: 'Satu paket keluarga Telkomsel untuk empat nomor lebih murah daripada empat kali isi ulang satuan.' },
  { title: 'Servis motor tiap 3 bulan', save: 33000, body: 'Oli dan busi rutin mencegah turun mesin. Biaya darurat mesin sekali bisa Rp1.200.000 — sekitar Rp400.000 setahun kalau dirata-rata.' },
  { title: 'Arisan tetap, pisahkan dari hiburan', save: 0, body: 'Arisan Rp200.000 bukan hiburan; memindahkannya ke amplop sendiri membuat amplop hiburan jujur dan tidak gampang jebol.' },
  { title: 'Ambil 2 pesanan katering tambahan', save: 900000, body: 'Satu pesanan arisan atau syukuran memberi Sari sekitar Rp450.000. Dua pesanan ekstra sebulan menutup seluruh kelebihan belanja bulan ini.' },
];

export function rupiah(n) {
  const sign = n < 0 ? '−' : '';
  return sign + 'Rp' + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function rupiahShort(n) {
  if (Math.abs(n) >= 1000000) return 'Rp' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function pct(n, d) {
  return d === 0 ? 0 : (n / d) * 100;
}

// Ringkasan yang dihitung dari data di atas — satu sumber kebenaran untuk
// semua tampilan, supaya angka di kartu, donat, dan tren selalu sama.
export function totals() {
  const income = FAMILY.income.reduce((s, x) => s + x.amount, 0);
  let planned = 0;
  let spent = 0;
  for (const g of ENVELOPES) {
    for (const e of g.items) {
      planned += e.planned;
      spent += e.spent;
    }
  }
  const unassigned = income - planned;
  const cashLeft = income - spent;
  const usedPct = pct(spent, planned);
  const essential = ENVELOPES[0].items.reduce((s, e) => s + e.planned, 0);
  const runway = GOALS[0].saved / essential;
  return { income, planned, spent, unassigned, cashLeft, usedPct, essential, runway };
}

export function groupTotals() {
  const t = totals();
  return ENVELOPES.map((g) => {
    const planned = g.items.reduce((s, e) => s + e.planned, 0);
    const spent = g.items.reduce((s, e) => s + e.spent, 0);
    return { group: g.group, targetPct: g.targetPct, blurb: g.blurb, planned, spent, actualPct: pct(planned, t.income) };
  });
}

export function alerts() {
  const out = [];
  for (const g of ENVELOPES) {
    for (const e of g.items) {
      const p = pct(e.spent, e.planned);
      if (p > 100) out.push({ level: 'over', name: e.name, pct: p, over: e.spent - e.planned });
      else if (p >= 90 && p < 100) out.push({ level: 'warn', name: e.name, pct: p, over: 0 });
    }
  }
  return out;
}

// Simulasi pelunasan satu utang: cicilan tetap tiap bulan sampai lunas.
// Mengembalikan bulan sampai lunas, total bunga, dan total yang dibayar.
export function simulateDebt(debt, extra = 0) {
  const r = debt.rate / 12;
  let bal = debt.balance;
  let interest = 0;
  let months = 0;
  const pay = debt.payment + extra;
  if (pay <= bal * r) return { months: Infinity, interest: Infinity, total: Infinity };
  while (bal > 0 && months < 600) {
    const i = bal * r;
    interest += i;
    bal = bal + i - pay;
    months += 1;
  }
  return { months, interest: Math.round(interest), total: Math.round(debt.balance + interest) };
}

// Simulasi strategi pelunasan semua utang: urutan target (snowball =
// saldo terkecil dulu, avalanche = bunga tertinggi dulu). Cicilan minimum
// dibayar ke semua utang; dana ekstra + cicilan utang yang sudah lunas
// digulirkan ke target berikutnya. Mengembalikan bulan sampai semua lunas
// dan total bunga.
export function simulatePlan(order, extra = 0) {
  const debts = order.map((d) => ({ ...d, bal: d.balance }));
  let interest = 0;
  let months = 0;
  let freed = extra;
  while (debts.some((d) => d.bal > 0) && months < 600) {
    months += 1;
    let pool = freed;
    for (const d of debts) {
      if (d.bal <= 0) continue;
      const i = d.bal * (d.rate / 12);
      interest += i;
      d.bal += i;
      const minPay = Math.min(d.payment, d.bal);
      d.bal -= minPay;
      if (d.bal <= 0) freed += d.payment;
    }
    // Dana ekstra + cicilan yang terbebaskan dipakai ke target pertama
    // yang masih punya sisa, bulan ini juga.
    for (const d of debts) {
      if (pool <= 0) break;
      if (d.bal <= 0) continue;
      const pay = Math.min(pool, d.bal);
      d.bal -= pay;
      pool -= pay;
      if (d.bal <= 0) freed += d.payment;
    }
  }
  return { months, interest: Math.round(interest) };
}

export function payoffDate(months) {
  if (!Number.isFinite(months)) return 'tidak lunas';
  const base = new Date(2026, 10, 27);
  base.setMonth(base.getMonth() + months);
  return base.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}
