window.pages['scan-makeup'] = function() {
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
        <div id="infoCardMakeup" style="background:rgba(0,0,0,0.7);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.15);border-radius:22px;color:white;display:flex;flex-direction:column;width:38px;height:38px;overflow:hidden;transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);box-shadow:0 8px 32px rgba(0,0,0,0.3);position:relative">
          <!-- Trigger Button (Absolute corner) -->
          <button onclick="toggleInfoCircle('infoCardMakeup', 'infoTitleMakeup', 'infoBodyMakeup', this)" style="position:absolute;top:4px;right:4px;background:rgba(255,255,255,0.15);border:none;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;color:white;cursor:pointer;z-index:2">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </button>

          <!-- Content (hidden by overflow default) -->
          <div style="width:260px">
            <div id="infoTitleMakeup" style="padding:10px 45px 10px 18px;font-size:14px;font-weight:800;opacity:0;transition:opacity 0.2s;white-space:nowrap">Scan Makeup AI</div>
            <div id="infoBodyMakeup" style="padding:0 18px 20px;opacity:0;transition:opacity 0.2s;pointer-events:none">
              <p style="font-size:12px;color:rgba(255,255,255,0.75);line-height:1.5">Temukan undertone kulit dan bentuk fitur wajah untuk dapet tutorial beserta gaya makeup paling cocok buatmu.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="scan-camera-bg" style="background: url('https://images.unsplash.com/photo-1512496115851-a408e8cece92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover">
        <div class="face-guide">
          <!-- Wajah Oval Guide -->
          <svg viewBox="0 0 200 250" style="position:relative;width:100%;height:100%;max-width:240px">
             <ellipse cx="100" cy="125" rx="75" ry="100" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-dasharray="8 8"/>
             <!-- Mata -->
             <circle cx="70" cy="100" r="10" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
             <circle cx="130" cy="100" r="10" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
             <!-- Bibir -->
             <path d="M 80 170 Q 100 180 120 170" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
          </svg>
          <div class="scan-overlay-line" style="background: linear-gradient(to right, transparent, var(--primary), transparent);"></div>
        </div>
      </div>
      <p class="scan-hint-text">Posisikan wajah penuh di dalam grid analisis</p>

      <div class="scan-result-sheet" id="scanResultSheet">
        <div class="sheet-handle"></div>
        <p style="font-size:11px;font-weight:700;color:var(--text-muted);letter-spacing:0.6px;text-transform:uppercase;margin-bottom:14px">Hasil Analisis Fitur Wajah</p>

        <div class="result-skin-type" style="background: var(--primary-light);">
          <div class="rst-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" width="22" height="22"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12 2.1 7.1"/><path d="M12 12l9.9 4.9"/></svg>
          </div>
          <div class="rst-info">
            <p class="rst-type">Wajah Oval & Mata Monolid</p>
            <p class="rst-sub">Cocok untuk teknik puppy eyeliner & blush menyamping</p>
          </div>
          <span class="badge badge-primary">Match 96%</span>
        </div>

        <div class="result-metrics">
          <div class="result-metric">
            <p class="rm-label">Skin Undertone</p>
            <p class="rm-value" style="color:var(--warning)">Warm (Olive)</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:100%;background:linear-gradient(90deg, #fcd5ce, #e29578)"></div></div>
          </div>
          <div class="result-metric">
            <p class="rm-label">Bentuk Bibir</p>
            <p class="rm-value" style="color:var(--info)">Full Lips</p>
            <div class="rm-bar"><div class="rm-bar-fill" style="width:100%;background:linear-gradient(90deg, #ffb5a7, #f08080)"></div></div>
          </div>
        </div>

        <div style="margin-bottom:16px">
          <p style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--text-primary)">Rekomendasi Gaya Makeup</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:100px;background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border)">✨ Douyin Makeup</span>
            <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:100px;background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border)">🍑 Peach Monochromatic</span>
            <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:100px;background:var(--bg-elevated);color:var(--text-primary);border:1px solid var(--border)">💧 Dewy Finish</span>
          </div>
        </div>

        <p style="font-size:13px;font-weight:700;margin-bottom:10px;color:var(--text-primary)">Tutorial Pilihan AI</p>
        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;margin-bottom:16px;scrollbar-width:none" class="minimal-scrollbar">
          <div style="flex-shrink:0;width:140px;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:var(--bg-card)">
            <div style="height:80px;background:url('https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=300&q=80') center/cover"></div>
            <div style="padding:8px">
              <p style="font-size:11px;font-weight:700;color:var(--text-primary);line-height:1.3;margin-bottom:4px">Puppy Eyeliner untuk Monolid</p>
              <p style="font-size:10px;color:var(--text-muted)">▶ 3 Menit Video</p>
            </div>
          </div>
          <div style="flex-shrink:0;width:140px;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);background:var(--bg-card)">
            <div style="height:80px;background:url('https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300&q=80') center/cover"></div>
            <div style="padding:8px">
              <p style="font-size:11px;font-weight:700;color:var(--text-primary);line-height:1.3;margin-bottom:4px">Mencari Shade Contour Warm</p>
              <p style="font-size:10px;color:var(--text-muted)">📝 Step-by-step Guide</p>
            </div>
          </div>
        </div>

        <button class="btn btn-primary btn-block mb-8" onclick="alert('Membuka Virtual Try-On')">Coba Filter Makeup Ini</button>
        <div style="height:12px"></div>
      </div>
    </div>

    <div class="scan-controls">
      <div class="scan-mode-tabs" style="grid-template-columns: 1fr 1fr 1fr;">
        <button class="scan-tab" id="scanTabFaceM" onclick="switchScanTab('face')">Skincare</button>
        <button class="scan-tab" id="scanTabIngM" onclick="switchScanTab('ingredients')">Bahan</button>
        <button class="scan-tab active" id="scanTabMakeupM" onclick="switchScanTab('makeup')">Makeup</button>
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
