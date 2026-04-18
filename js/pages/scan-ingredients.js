window.pages['scan-ingredients'] = function() {
  return `
  <div class="animate-fade">
    <!-- Header -->
    <div style="padding:20px 20px 12px;display:flex;align-items:center;justify-content:space-between">
      <button onclick="navigate('home')" style="background:var(--bg-elevated);border:1px solid var(--border);border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:var(--text-primary);cursor:pointer;box-shadow:var(--shadow-xs)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      
      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-elevated);border:1px solid var(--border);padding:6px 12px;border-radius:100px">
        <p style="font-size:14px;font-weight:800;color:var(--text-primary)">Scan Bahan AI</p>
        <button onclick="toggleScanInfo('infoTextIngredients', this)" style="background:var(--primary-light);color:var(--primary);border:none;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;cursor:pointer">
          <svg viewBox="0 0 24 24" fill="none" class="toggle-icon" stroke="currentColor" stroke-width="3" width="12" height="12" style="transition:transform 0.3s"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
    </div>

    <!-- Description (Expandable) -->
    <div style="padding:0 20px">
      <div id="infoTextIngredients" style="height:0;overflow:hidden;transition:all 0.3s ease;opacity:0;">
        <div style="background:var(--bg-elevated);padding:12px;border-radius:16px;border:1px dashed var(--border);margin-bottom:16px">
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.5">Ketahui apakah kandungan suatu produk aman dan cocok untuk dibeli. Cukup foto label kandungannya.</p>
        </div>
      </div>
    </div>
    <div style="padding:0 16px 16px">
      <div class="ingredients-upload-zone" id="uploadZone" onclick="simulateScanIng()">
        <div class="upload-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="26" height="26"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </div>
        <p class="upload-title">Foto Label Produk</p>
        <p class="upload-desc">Ambil foto bagian ingredients dari produk skincare-mu. AI akan analisa dalam hitungan detik.</p>
        <button class="btn btn-primary mt-16" style="pointer-events:none">Foto Sekarang</button>
      </div>

      <div class="divider-text" style="margin:14px 0">atau</div>

      <button class="btn btn-secondary btn-block" onclick="simulateScanIng()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        Pilih dari Galeri
      </button>
    </div>

    <div id="ingredientsResult" style="display:none;padding:0 16px">
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:14px;margin-bottom:12px;box-shadow:var(--shadow-xs)">
        <p style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px">Produk Terdeteksi</p>
        <div style="display:flex;align-items:center;gap:12px">
          <div style="width:48px;height:48px;border-radius:var(--radius);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;color:var(--text-muted)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="26"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <div>
            <p style="font-size:15px;font-weight:800;color:var(--text-primary)">Cetaphil Moisturizing Cream</p>
            <p style="font-size:12px;color:var(--text-muted)">Moisturizer · 250ml</p>
          </div>
        </div>
      </div>

      <div style="background:var(--success-bg);border:1px solid rgba(16,185,129,0.2);border-radius:var(--radius-lg);padding:16px;margin-bottom:12px;text-align:center">
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:6px">Kecocokan dengan Kulitmu</p>
        <p style="font-size:44px;font-weight:800;color:var(--success);line-height:1">88%</p>
        <span class="badge badge-success" style="margin-top:8px">Sangat Cocok</span>
      </div>

      <p style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--text-primary)">Analisa Bahan Aktif</p>
      ${ingItems()}

      <div style="background:var(--bg-elevated);border-radius:var(--radius);padding:12px;margin:12px 0">
        <p style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Penjelasan Ilmiah</p>
        <p style="font-size:12px;color:var(--text-secondary);line-height:1.65">Formulasi ini mengandung glycerin sebagai humektan yang menarik kelembaban dari udara ke lapisan kulit. Niacinamide bekerja dengan menghambat transfer melanosom, membantu mencerahkan dan meratakan warna kulit.</p>
      </div>

      <button class="btn btn-primary btn-block mb-12" onclick="navigate('marketplace')">Beli Produk Ini</button>
      <div style="height:12px"></div>
    </div>

    <div style="padding:0 16px" id="scanHistory">
      <p style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--text-primary)">Riwayat Scan</p>
      ${scanHistItems()}
    </div>
  </div>`;
};

function ingItems() {
  const items = [
    { name:'Glycerin', effect:'Humektan — menjaga kelembaban kulit', status:'safe', note:'Aman & efektif' },
    { name:'Niacinamide 5%', effect:'Mencerahkan, memperkecil pori-pori', status:'good', note:'Cocok dengan kulitmu' },
    { name:'Hyaluronic Acid', effect:'Hidrasi intensif, plumping effect', status:'good', note:'Sangat dibutuhkan' },
    { name:'Fragrance', effect:'Aroma — tidak ada manfaat kulit', status:'caution', note:'Berpotensi iritasi ringan' },
    { name:'Dimethicone', effect:'Emollient — melembutkan tekstur', status:'safe', note:'Aman untuk kulit kombinasi' },
  ];
  const statusColor = { good:'var(--primary)', safe:'var(--success)', caution:'var(--warning)' };
  const statusBg    = { good:'var(--primary-light)', safe:'var(--success-bg)', caution:'var(--warning-bg)' };
  return items.map(i => `
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;margin-bottom:8px;display:flex;align-items:flex-start;gap:10px;box-shadow:var(--shadow-xs)">
      <div style="width:8px;height:8px;border-radius:50%;background:${statusColor[i.status]};margin-top:5px;flex-shrink:0"></div>
      <div style="flex:1">
        <p style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:2px">${i.name}</p>
        <p style="font-size:11px;color:var(--text-secondary);margin-bottom:4px">${i.effect}</p>
        <span style="font-size:10px;font-weight:700;color:${statusColor[i.status]};background:${statusBg[i.status]};padding:2px 8px;border-radius:100px">${i.note}</span>
      </div>
    </div>`).join('');
}

function scanHistItems() {
  const items = [
    { name:"Pond's Age Miracle", score:'72%', date:'2 hari lalu' },
    { name:'Biore UV Aqua Rich', score:'95%', date:'5 hari lalu' },
    { name:'The Ordinary AHA 30%', score:'61%', date:'1 minggu lalu' },
  ];
  return items.map(i => `
    <div class="scan-hist-item">
      <div class="scan-hist-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </div>
      <div style="flex:1">
        <p style="font-size:13px;font-weight:600;color:var(--text-primary)">${i.name}</p>
        <p style="font-size:11px;color:var(--text-muted)">${i.date}</p>
      </div>
      <p style="font-size:14px;font-weight:800;color:var(--primary)">${i.score}</p>
    </div>`).join('');
}

function simulateScanIng() {
  window.requestCoinScan(() => {
    const zone = document.getElementById('uploadZone');
    const hist = document.getElementById('scanHistory');
    if (!zone) return;
    zone.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:24px"><div class="spinner"></div><p style="font-size:13px;color:var(--text-secondary)">Menganalisa ingredients...</p></div>`;
    setTimeout(() => {
      zone.style.display = 'none';
      if (hist) hist.style.display = 'none';
      const res = document.getElementById('ingredientsResult');
      if (res) res.style.display = 'block';
    }, 2000);
  });
}
