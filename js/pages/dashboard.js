window.pages.dashboard = function() {
  const bars = [
    {l:'Mar 1',v:58},{l:'Mar 8',v:62},{l:'Mar 15',v:61},
    {l:'Mar 22',v:67},{l:'Apr 1',v:69},{l:'Apr 8',v:74},
  ];
  const mx = Math.max(...bars.map(d=>d.v));
  return `
  <div class="animate-fade">
    <div class="dashboard-header-card">
      <p class="dhc-title">Skor Kesehatan Kulit</p>
      <p class="dhc-score">74</p>
      <p class="dhc-change">Dari 100 · <span>Naik +5 dari bulan lalu</span></p>
    </div>

    <div class="chart-area">
      <p class="chart-title">Tren 6 Minggu Terakhir</p>
      <div class="chart-bars">
        ${bars.map(d=>`
          <div class="chart-bar-wrap">
            <div class="chart-bar" style="height:${(d.v/mx*100)}%"></div>
            <span class="chart-bar-label">${d.l}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="metric-cards">
      <div class="metric-card">
        <div class="mc-icon" style="background:var(--info-bg);color:var(--info)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/></svg>
        </div>
        <p class="mc-label">Hidrasi</p>
        <p class="mc-value" style="color:var(--info)">52%</p>
        <p class="mc-trend">+8% minggu ini</p>
      </div>
      <div class="metric-card">
        <div class="mc-icon" style="background:var(--warning-bg);color:var(--warning)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
        </div>
        <p class="mc-label">Kecerahan</p>
        <p class="mc-value" style="color:var(--warning)">78%</p>
        <p class="mc-trend">+3% minggu ini</p>
      </div>
      <div class="metric-card">
        <div class="mc-icon" style="background:var(--success-bg);color:var(--success)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <p class="mc-label">Skin Barrier</p>
        <p class="mc-value" style="color:var(--success)">81%</p>
        <p class="mc-trend">+12% bulan ini</p>
      </div>
      <div class="metric-card">
        <div class="mc-icon" style="background:var(--danger-bg);color:var(--danger)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <p class="mc-label">Jerawat</p>
        <p class="mc-value" style="color:var(--danger)">3</p>
        <p class="mc-trend" style="color:var(--success)">-4 dari minggu lalu</p>
      </div>
    </div>

    <div class="before-after-card">
      <div class="ba-header">
        <h3>Before &amp; After (30 Hari)</h3>
        <span class="badge badge-success">+5 Poin</span>
      </div>
      <div class="ba-images">
        <div class="ba-col">
          <div class="ba-img ba-before">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="ba-label ba-label-before">Sebelum · 17 Mar</div>
        </div>
        <div class="ba-divider"></div>
        <div class="ba-col">
          <div class="ba-img ba-after">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.5" width="40" height="40"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="ba-label ba-label-after">Sekarang · 16 Apr</div>
        </div>
      </div>
      <div style="padding:12px;display:flex;gap:6px;flex-wrap:wrap">
        <span class="badge badge-success">Lebih Cerah</span>
        <span class="badge badge-primary">Lebih Lembab</span>
        <span class="badge badge-info">Jerawat Berkurang</span>
      </div>
    </div>

    <div style="padding:0 16px 16px">
      <p style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--text-primary)">Fokus Minggu Ini</p>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;align-items:center;gap:12px;margin-bottom:8px;box-shadow:var(--shadow-xs)">
        <div style="width:36px;height:36px;border-radius:var(--radius-sm);background:var(--warning-bg);color:var(--warning);display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        <div style="flex:1">
          <p style="font-size:13px;font-weight:600;color:var(--text-primary)">Konsistensi Rutinitas</p>
          <p style="font-size:11px;color:var(--text-muted)">Sudah 18 hari berturut-turut!</p>
        </div>
        <span style="font-size:16px;font-weight:800;color:var(--warning)">18</span>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:var(--shadow-xs)" onclick="navigate('scan-ingredients')">
        <div style="width:36px;height:36px;border-radius:var(--radius-sm);background:var(--info-bg);color:var(--info);display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/></svg>
        </div>
        <div style="flex:1">
          <p style="font-size:13px;font-weight:600;color:var(--text-primary)">Tambah Hydrating Toner</p>
          <p style="font-size:11px;color:var(--text-muted)">Hidrasi kamu masih rendah</p>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </div>
    <div style="height:12px"></div>
  </div>`;
};
