window.pages['scan-face'] = function() {
  return `
  <div class="scan-page" style="height:100%;position:relative">
    <div class="scan-camera-area">
      <!-- Top Controls -->
      <div style="position:absolute;top:20px;left:20px;z-index:15">
        <button onclick="navigate('home')" style="background:rgba(0,0,0,0.5);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.1);border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:white;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.2)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
      </div>

      <div style="position:absolute;top:20px;right:20px;z-index:30">
        <div id="infoCardFace" style="background:rgba(0,0,0,0.7);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.15);border-radius:22px;color:white;display:flex;flex-direction:column;width:38px;height:38px;overflow:hidden;transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);box-shadow:0 8px 32px rgba(0,0,0,0.3);position:relative">
          <!-- Trigger Button (Absolute corner) -->
          <button onclick="toggleInfoCircle('infoCardFace', 'infoTitleFace', 'infoBodyFace', this)" style="position:absolute;top:4px;right:4px;background:rgba(255,255,255,0.15);border:none;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;color:white;cursor:pointer;z-index:2">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </button>

          <!-- Content (hidden by overflow default) -->
          <div style="width:260px">
            <div id="infoTitleFace" style="padding:10px 45px 10px 18px;font-size:14px;font-weight:800;opacity:0;transition:opacity 0.2s;white-space:nowrap">Scan Skincare AI</div>
            <div id="infoBodyFace" style="padding:0 18px 20px;opacity:0;transition:opacity 0.2s;pointer-events:none">
              <p style="font-size:12px;color:rgba(255,255,255,0.75);line-height:1.5">Deteksi masalah kulit seperti jerawat, hidrasi, tekstur, dan dapatkan rutinitas skincare khusus untukmu.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="scan-camera-bg">
        <div class="face-guide"><div class="scan-overlay-line"></div></div>
        <div class="scan-corners">
          <div class="corner corner-tl"></div><div class="corner corner-tr"></div>
          <div class="corner corner-bl"></div><div class="corner corner-br"></div>
        </div>
      </div>
      <p class="scan-hint-text">Posisikan wajah di dalam panduan</p>

      <div class="scan-result-sheet" id="scanResultSheet">
        <div class="sheet-handle"></div>
        <p style="font-size:11px;font-weight:700;color:var(--text-muted);letter-spacing:0.6px;text-transform:uppercase;margin-bottom:14px">Hasil Analisa AI</p>

        <div class="result-skin-type">
          <div class="rst-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="rst-info">
            <p class="rst-type">Kulit Kombinasi</p>
            <p class="rst-sub">Berminyak di T-zone, kering di area pipi</p>
          </div>
          <span class="badge badge-primary">94%</span>
        </div>

        <div class="result-metrics">
          <div class="result-metric">
            <p class="rm-label">Kadar Minyak</p>
            <p class="rm-value" style="color:var(--warning)">68%</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:68%;background:var(--warning)"></div></div>
          </div>
          <div class="result-metric">
            <p class="rm-label">Hidrasi</p>
            <p class="rm-value" style="color:var(--info)">52%</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:52%;background:var(--info)"></div></div>
          </div>
          <div class="result-metric">
            <p class="rm-label">Tekstur</p>
            <p class="rm-value" style="color:var(--primary)">71</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:71%;background:var(--primary)"></div></div>
          </div>
          <div class="result-metric">
            <p class="rm-label">Kecerahan</p>
            <p class="rm-value" style="color:var(--success)">78</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:78%;background:var(--success)"></div></div>
          </div>
        </div>

        <div style="margin-bottom:14px">
          <p style="font-size:13px;font-weight:700;margin-bottom:8px;color:var(--text-primary)">Masalah Terdeteksi</p>
          <div class="concern-list">
            <span class="concern-tag ct-danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Jerawat aktif (3)
            </span>
            <span class="concern-tag ct-warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/></svg>
              Kurang hidrasi
            </span>
            <span class="concern-tag ct-info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Pori-pori terlihat
            </span>
          </div>
        </div>

        <div style="background:var(--bg-elevated);border-radius:var(--radius);padding:12px;margin-bottom:14px">
          <p style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Penjelasan Ilmiah</p>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.65">Kulit kombinasi terjadi karena distribusi kelenjar sebaceous yang tidak merata. Zona T menghasilkan lebih banyak sebum karena konsentrasi kelenjar minyak yang lebih tinggi. Kondisi ini umum pada usia 20–35 tahun.</p>
        </div>

        <button class="btn btn-primary btn-block mb-8" onclick="navigate('marketplace')">Lihat Rekomendasi Produk</button>
        <button class="btn btn-secondary btn-block" onclick="navigate('chatbot')">Tanya AI tentang Hasil Ini</button>
        <div style="height:12px"></div>
      </div>
    </div>

    <div class="scan-controls">
      <div class="scan-mode-tabs" style="grid-template-columns: 1fr 1fr 1fr;">
        <button class="scan-tab active" id="scanTabFace" onclick="switchScanTab('face')">Skincare</button>
        <button class="scan-tab" id="scanTabIng" onclick="switchScanTab('ingredients')">Bahan</button>
        <button class="scan-tab" id="scanTabMakeup" onclick="switchScanTab('makeup')">Makeup</button>
      </div>
      <div class="scan-btn-row">
        <button class="scan-gallery-btn" title="Pilih dari galeri">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <button class="scan-capture-btn" id="captureBtn" onclick="doCapture()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="26" height="26"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </button>
        <button class="scan-gallery-btn" title="Flip kamera">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
        </button>
      </div>
    </div>
  </div>`;
};

function switchScanTab(tab) {
  if (tab === 'face') navigate('scan-face');
  if (tab === 'ingredients') navigate('scan-ingredients');
  if (tab === 'makeup') navigate('scan-makeup');
}

function doCapture() {
  window.requestCoinScan(() => {
    const btn = document.getElementById('captureBtn');
    if (btn) { btn.style.transform = 'scale(0.88)'; setTimeout(() => btn.style.transform = '', 150); }
    const flash = document.createElement('div');
    flash.style.cssText = 'position:absolute;inset:0;background:white;opacity:0.7;z-index:5;animation:fadeFlash 0.45s forwards;pointer-events:none';
    const area = document.querySelector('.scan-camera-area');
    if (area) { area.appendChild(flash); setTimeout(() => flash.remove(), 500); }
    setTimeout(() => {
      const sheet = document.getElementById('scanResultSheet');
      if (sheet) sheet.classList.add('open');
    }, 1400);
  });
}
if (!document.getElementById('flashStyle')) {
  const s = document.createElement('style');
  s.id = 'flashStyle';
  s.textContent = '@keyframes fadeFlash { from{opacity:0.7} to{opacity:0} }';
  document.head.appendChild(s);
}

window.toggleScanInfo = function(id, btn) {
  const el = document.getElementById(id);
  const icon = btn.querySelector('.toggle-icon');
  if (el.style.height === '0px' || el.style.height === '') {
    el.style.height = el.scrollHeight + 'px';
    el.style.opacity = '1';
    if (icon) icon.style.transform = 'rotate(180deg)';
  } else {
    el.style.height = '0px';
    el.style.opacity = '0';
    if (icon) icon.style.transform = 'rotate(0deg)';
  }
}
