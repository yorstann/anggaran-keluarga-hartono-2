// Router + state untuk Anggaran Keluarga Hartono.
// Satu halaman (index.html) dengan sepuluh tampilan yang diganti lewat
// hash (#/amplop, #/kas, ...). Perubahan pengguna — rencana amplop,
// transaksi tambahan, tagihan yang ditandai, dana ekstra utang — disimpan
// di localStorage dengan kunci hartono-budget-v5 dan bisa dikembalikan.

import { TRANSACTIONS, ENVELOPES, totals } from './data.js';
import { render, NAV } from './views.js';

const KEY = 'hartono-budget-v5';
const VIEW_TITLES = Object.fromEntries(NAV);

function defaultState() {
  return {
    envelopePlan: {},
    transactions: TRANSACTIONS.map((tx, i) => ({ ...tx, id: 't' + i })),
    paidBills: {},
    extraDebt: 0,
    scenario: 'normal',
    calcIncome: null,
    filter: '',
    filterCat: 'semua',
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...saved,
      transactions: Array.isArray(saved.transactions) && saved.transactions.length ? saved.transactions : base.transactions,
    };
  } catch {
    return defaultState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: situs tetap jalan, hanya tidak tersimpan.
  }
}

let state = loadState();

function currentView() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot && VIEW_TITLES[shot]) return shot;
  const m = location.hash.match(/^#\/([a-z]+)/);
  return m && VIEW_TITLES[m[1]] ? m[1] : 'ringkasan';
}

function renderNav(view) {
  const nav = document.getElementById('nav');
  nav.innerHTML = NAV.map(([id, label]) =>
    `<a href="#/${id}" class="${id === view ? 'active' : ''}" ${id === view ? 'aria-current="page"' : ''}>${label}</a>`).join('');
}

function download(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toCSV(rows) {
  const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const head = ['Tanggal', 'Keterangan', 'Amplop', 'Jumlah (Rp)'].map(esc).join(',');
  const lines = rows.map((tx) => [tx.d, tx.desc, tx.cat, tx.amount].map(esc).join(','));
  return [head, ...lines].join('\n');
}

function rerender() {
  const view = currentView();
  const main = document.getElementById('view');
  main.innerHTML = render(view, state);
  renderNav(view);
  document.title = `${VIEW_TITLES[view]} — Anggaran Keluarga Hartono`;
  wire(view);
}

function wire(view) {
  const main = document.getElementById('view');

  main.querySelectorAll('input[data-env]').forEach((input) => {
    input.addEventListener('change', () => {
      const val = Number(input.value);
      if (Number.isFinite(val) && val >= 0) {
        state.envelopePlan[input.dataset.env] = Math.round(val);
        saveState(state);
        rerender();
      }
    });
  });

  const resetPlans = document.getElementById('reset-plans');
  if (resetPlans) {
    resetPlans.addEventListener('click', () => {
      state.envelopePlan = {};
      saveState(state);
      rerender();
    });
  }

  main.querySelectorAll('[data-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scenario = btn.dataset.scenario;
      saveState(state);
      rerender();
    });
  });

  const calcIncome = document.getElementById('calc-income');
  if (calcIncome) {
    calcIncome.addEventListener('change', () => {
      const val = Number(calcIncome.value);
      if (Number.isFinite(val) && val > 0) {
        state.calcIncome = Math.round(val);
        saveState(state);
        rerender();
      }
    });
  }

  const extraDebt = document.getElementById('extra-debt');
  if (extraDebt) {
    extraDebt.addEventListener('input', () => {
      state.extraDebt = Number(extraDebt.value);
      const label = document.getElementById('extra-debt-val');
      if (label) label.textContent = 'Rp' + Number(extraDebt.value).toLocaleString('id-ID');
    });
    extraDebt.addEventListener('change', () => {
      saveState(state);
      rerender();
    });
  }

  main.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.bill;
      state.paidBills[key] = !state.paidBills[key];
      saveState(state);
      rerender();
    });
  });

  const addForm = document.getElementById('add-tx');
  if (addForm) {
    addForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const date = document.getElementById('tx-date').value;
      const desc = document.getElementById('tx-desc').value.trim();
      const cat = document.getElementById('tx-cat').value;
      const amount = Number(document.getElementById('tx-amount').value);
      if (!date || !desc || !Number.isFinite(amount) || amount === 0) return;
      state.transactions.push({ d: date, desc, cat, amount: Math.round(amount), id: 'u' + Date.now(), user: true });
      state.transactions.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
      saveState(state);
      rerender();
    });
  }

  const resetTx = document.getElementById('reset-tx');
  if (resetTx) {
    resetTx.addEventListener('click', () => {
      state.transactions = defaultState().transactions;
      saveState(state);
      rerender();
    });
  }

  const exportCsv = document.getElementById('export-csv');
  if (exportCsv) {
    exportCsv.addEventListener('click', () => {
      download('transaksi-hartono-november-2026.csv', toCSV(state.transactions), 'text/csv;charset=utf-8');
    });
  }

  const exportJson = document.getElementById('export-json');
  if (exportJson) {
    exportJson.addEventListener('click', () => {
      download('transaksi-hartono-november-2026.json', JSON.stringify(state.transactions, null, 2), 'application/json');
    });
  }

  const search = document.getElementById('tx-search');
  if (search) {
    search.addEventListener('input', () => {
      state.filter = search.value;
      const pos = search.selectionStart;
      rerender();
      const again = document.getElementById('tx-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }

  const filterCat = document.getElementById('tx-filter-cat');
  if (filterCat) {
    filterCat.addEventListener('change', () => {
      state.filterCat = filterCat.value;
      saveState(state);
      rerender();
    });
  }

  main.querySelectorAll('[data-del-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.transactions = state.transactions.filter((tx) => tx.id !== btn.dataset.delTx);
      saveState(state);
      rerender();
    });
  });
}

window.addEventListener('hashchange', rerender);
document.addEventListener('DOMContentLoaded', rerender);
if (document.readyState !== 'loading') rerender();

// Angka ringkasan untuk konsol — berguna saat memeriksa konsistensi.
if (typeof window !== 'undefined') {
  window.__hartonoTotals = totals;
}
