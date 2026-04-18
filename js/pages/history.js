window.pages = window.pages || {};
window.pages.history = function() {
  const transactions = [
    { title: 'Isi Jurnal (+5 Koin)', type: 'in', amount: '+5', desc: 'Konsistensi harian 1', time: 'Baru saja', icon: 'book' },
    { title: 'Top Up Koin', type: 'in', amount: '+100', desc: 'Pembayaran berhasil', time: 'Hari ini, 10:45', icon: 'coin' },
    { title: 'SkinScan Flawless', type: 'out_money', amount: 'Rp 79k', desc: 'Langganan 1 Bulan', time: 'Hari ini, 10:42', icon: 'star' },
    { title: 'Scan Analisa Wajah', type: 'out', amount: '-10', desc: 'Premium AI Analysis', time: 'Kemarin, 08:30', icon: 'ai' },
    { title: 'Welcome Bonus', type: 'in', amount: '+50', desc: 'Bonus pengguna baru', time: '14 Apr 2026', icon: 'gift' }
  ];

  function getIcon(type) {
    switch(type) {
      case 'book': return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>';
      case 'coin': return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>';
      case 'star': return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
      case 'ai': return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
      case 'gift': return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>';
      default: return '';
    }
  }

  function getColor(typeCode) {
    if(typeCode === 'in') return 'var(--success)';
    if(typeCode === 'out') return 'var(--danger)';
    return 'var(--text-primary)';
  }

  return `
  <div class="animate-fade">
    <div class="page-section" style="padding-top:20px">
      <div style="background:var(--primary-dark);color:white;padding:24px;border-radius:var(--radius-xl);text-align:center;box-shadow:var(--shadow-md);margin-bottom:24px">
        <p style="font-size:12px;opacity:0.8;margin-bottom:6px">Total Saldo Koin</p>
        <div style="font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:8px">
          <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2.5" width="28"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
          <span id="historyCoinBalance">${globalCoins}</span>
        </div>
        <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:white;margin-top:16px;border-radius:100px" onclick="navigate('premium')">
          Top Up Koin
        </button>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="font-size:16px;font-weight:800;color:var(--text-primary)">Riwayat Terbaru</h3>
        <select style="background:var(--bg-elevated);color:var(--text-secondary);border:1px solid var(--border);border-radius:8px;padding:6px 10px;font-size:11px;outline:none;cursor:pointer">
          <option>Semua (Koin & Tagihan)</option>
          <option>Pemasukan</option>
          <option>Pengeluaran</option>
        </select>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:40px">
        ${transactions.map(t => `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:14px;display:flex;align-items:center;gap:12px;box-shadow:var(--shadow-xs)">
          <div style="width:40px;height:40px;border-radius:50%;background:var(--bg-elevated);color:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ${getIcon(t.icon)}
          </div>
          <div style="flex:1">
            <p style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:2px">${t.title}</p>
            <p style="font-size:11px;color:var(--text-muted)">${t.time} · ${t.desc}</p>
          </div>
          <div style="text-align:right">
            <p style="font-size:14px;font-weight:800;color:${getColor(t.type)}">${t.amount}</p>
            ${t.type === 'out_money' ? '' : '<p style="font-size:10px;color:var(--text-muted)">Koin</p>'}
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </div>
  `;
};
