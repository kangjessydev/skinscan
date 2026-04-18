window.pages = window.pages || {};
window.pages.progress = function() {
  return `
  <div class="page-section" style="padding-top:20px">
    <h2 style="font-size:18px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Progres Kulitmu</h2>
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-xl);overflow:hidden;margin-bottom:20px;box-shadow:var(--shadow-md)">
      <div style="position:relative;height:300px;background:#ddd">
         <!-- Dummy representation of before after -->
         <div style="position:absolute;inset:0;background:var(--primary-light)"></div>
         <div style="position:absolute;inset:0;right:50%;background:rgba(0,0,0,0.05)"></div>
         
         <!-- middle line -->
         <div style="position:absolute;top:0;bottom:0;left:50%;width:2px;background:white;transform:translateX(-50%);z-index:5">
           <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:28px;height:28px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-md)">
             <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" width="14" height="14" style="margin-right:-2px"><path d="M15 18l-6-6 6-6"/></svg>
             <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" width="14" height="14"><path d="M9 18l6-6-6-6"/></svg>
           </div>
         </div>
         <span style="position:absolute;bottom:12px;left:12px;background:rgba(0,0,0,0.4);color:white;font-size:10px;padding:2px 8px;border-radius:100px;font-weight:600">Bulan Lalu</span>
         <span style="position:absolute;bottom:12px;right:12px;background:var(--primary);color:white;font-size:10px;padding:2px 8px;border-radius:100px;font-weight:600">Hari Ini</span>
         <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;color:var(--text-muted);font-weight:600;font-size:14px;z-index:2">Simulasi Fotomu</div>
      </div>
      <div style="padding:16px">
        <p style="font-size:14px;font-weight:700;color:var(--text-primary);margin-bottom:4px">Kemerahan Berkurang 40%!</p>
        <p style="font-size:12px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px">Tekstur kulit di area pipi lebih halus dan hidrasi meningkat dari 52% ke 78%. Pertahankan rutinitasmu!</p>
        
        <div style="background:var(--bg-elevated);border-left:3px solid var(--primary);padding:10px 14px;border-radius:0 var(--radius) var(--radius) 0">
           <p style="font-size:11px;font-weight:700;color:var(--primary);margin-bottom:4px;display:flex;align-items:center;gap:4px">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
             Korelasi Jurnal AI
           </p>
           <p style="font-size:11px;color:var(--text-secondary);line-height:1.4">Minggu ini kamu mencatat banyak status <strong>Breakout</strong> di Jurnal. Ini sejalan dengan skin barrier-mu yang agak melemah. Perbanyak minum air putih dan kurangi pemakaian aktif ya!</p>
        </div>
      </div>
    </div>
    <button class="btn btn-primary btn-block" onclick="navigate('scan-face')">Scan Ulang (10 Koin)</button>
  </div>
  `;
};
