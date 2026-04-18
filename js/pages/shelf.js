window.pages = window.pages || {};
window.pages.shelf = function() {
  return `
  <div class="page-section" style="padding-top:20px">
     <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
       <h2 style="font-size:18px;font-weight:800;color:var(--text-primary)">Rak SkinCare Virtual</h2>
       <button class="btn btn-outline" style="padding:6px 12px;font-size:11px;border-radius:100px" onclick="navigate('scan-ingredients')">+ Tambah</button>
     </div>
     <div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.2);padding:12px;border-radius:var(--radius);display:flex;gap:12px;margin-bottom:20px">
       <svg viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2" width="20" height="20" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
       <div>
         <p style="font-size:12px;font-weight:700;color:var(--warning)">Peringatan AI</p>
         <p style="font-size:11px;color:var(--text-secondary);margin-top:2px;line-height:1.4">Kamu punya <strong>Retinol</strong> dan <strong>AHA BHA Toner</strong> di rak. Jangan dipakai di layer yang sama, ya! Biar skin barrier kamu tetap aman.</p>
       </div>
     </div>

     <div style="background:var(--primary-light);border:1px solid rgba(134,190,234,0.3);border-radius:var(--radius-xl);padding:20px;margin-bottom:20px">
       <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:8px;display:flex;align-items:center;gap:6px">
         <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" width="16" height="16"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
         Smart Routine Builder
       </h3>
       <p style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;line-height:1.5">AI telah menyusun urutan pakai skincare malam optimal dari koleksi rak-mu:</p>
       <div style="display:flex;flex-direction:column;gap:8px">
         <div style="display:flex;align-items:center;gap:10px;background:var(--bg-card);padding:10px;border-radius:var(--radius);box-shadow:var(--shadow-xs)"><span style="background:var(--primary);color:var(--text-white);width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">1</span><span style="font-size:12px;font-weight:700;color:var(--text-primary)">Gentle Facial Wash</span></div>
         <div style="display:flex;align-items:center;gap:10px;background:var(--bg-card);padding:10px;border-radius:var(--radius);box-shadow:var(--shadow-xs)"><span style="background:var(--primary);color:var(--text-white);width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">2</span><span style="font-size:12px;font-weight:700;color:var(--text-primary)">Hydrating Toner <span style="font-size:9px;color:var(--warning);font-weight:600;margin-left:4px">(Skip AHA BHA malam ini!)</span></span></div>
         <div style="display:flex;align-items:center;gap:10px;background:var(--bg-card);padding:10px;border-radius:var(--radius);box-shadow:var(--shadow-xs)"><span style="background:var(--primary);color:var(--text-white);width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">3</span><span style="font-size:12px;font-weight:700;color:var(--text-primary)">Retinol 1% Serum</span></div>
         <div style="display:flex;align-items:center;gap:10px;background:var(--bg-card);padding:10px;border-radius:var(--radius);box-shadow:var(--shadow-xs)"><span style="background:var(--primary);color:var(--text-white);width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">4</span><span style="font-size:12px;font-weight:700;color:var(--text-primary)">Ceramide Moisturizer</span></div>
       </div>
     </div>

     <h3 style="font-size:15px;font-weight:700;color:var(--text-primary);margin-bottom:12px">Semua Produkmu (4)</h3>
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        ${['Retinol 1% Serum', 'AHA BHA Exfoliating Toner', 'Gentle Facial Wash', 'Ceramide Moisturizer'].map(p => `
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:14px;text-align:center">
             <div style="width:48px;height:48px;background:var(--bg-elevated);border-radius:50%;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;color:var(--text-muted)">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/></svg>
             </div>
             <p style="font-size:12px;font-weight:700;color:var(--text-primary);line-height:1.3">${p}</p>
          </div>
        `).join('')}
     </div>
  </div>
  `;
};
