window.pages = window.pages || {};
window.pages.diary = function() {
  return `
  <div class="page-section" style="padding-top:20px">
    <div style="background:var(--primary-light);border-radius:var(--radius-xl);padding:24px;text-align:center;margin-bottom:20px;border:1px solid rgba(134,190,234,0.3)">
      <h2 style="font-size:20px;font-weight:800;color:var(--text-primary);margin-bottom:6px">Jurnal Glowingmu</h2>
      <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;max-width:280px;margin:0 auto">Catat rutinitas hari ini dan bangun streak-mu! Tiap streak 7 hari dapat 50 Koin! ✨</p>
    </div>
    
    <h3 style="font-size:15px;font-weight:700;margin-bottom:12px;color:var(--text-primary)">Rutinitas Pagi (AM)</h3>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px">
      ${['Sabun Cuci Muka', 'Hydrating Toner', 'Vitamin C Serum', 'Sunscreen SPF 50'].map(t => `
        <label style="display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);cursor:pointer">
          <input type="checkbox" style="width:18px;height:18px;accent-color:var(--primary)">
          <span style="font-size:13px;font-weight:600;color:var(--text-secondary)">${t}</span>
        </label>
      `).join('')}
    </div>

    <h3 style="font-size:15px;font-weight:700;margin-bottom:12px;color:var(--text-primary)">Gimana Perasaan Kulitmu?</h3>
    <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:10px;margin-bottom:30px">
      ${[
        {i:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>', l:'Kenyal'},
        {i:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 15h8"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>', l:'Biasa'},
        {i:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>', l:'Kering'},
        {i:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="11" y2="10"/><line x1="15" y1="9" x2="13" y2="10"/></svg>', l:'Breakout'}
      ].map(m => `
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);cursor:pointer" onclick="this.style.borderColor='var(--primary)';this.style.color='var(--primary)'">
          ${m.i}
          <span style="font-size:11px;font-weight:600">${m.l}</span>
        </div>
      `).join('')}
    </div>

    <button class="btn btn-primary btn-block btn-lg" onclick="saveDiary()">Simpan Jurnal Hari Ini (+5 Koin)</button>
  </div>
  `;
};

function saveDiary() {
  updateCoins(5);
  showToast('Yeay! Jurnal tersimpan. Dapat 5 Koin!');
  setTimeout(() => navigate('home'), 1500);
}
