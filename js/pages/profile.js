window.pages.profile = function() {
  return `
  <div class="animate-fade">
    <div class="profile-hero">
      <div class="profile-avatar-lg">SR</div>
      <p class="profile-name">Siti Rahayu</p>
      <p class="profile-bio">Beauty enthusiast · Kulit kombinasi</p>
      <div class="profile-stats">
        <div class="pstat"><p class="pstat-num">18</p><p class="pstat-label">Postingan</p></div>
        <div class="pstat"><p class="pstat-num">247</p><p class="pstat-label">Follower</p></div>
        <div class="pstat"><p class="pstat-num">89</p><p class="pstat-label">Following</p></div>
      </div>
      <div style="display:flex;gap:8px;width:100%">
        <button class="btn btn-outline btn-sm" style="flex:1">Edit Profil</button>
        <button class="btn btn-secondary btn-sm" style="flex:1">Bagikan</button>
      </div>
    </div>

    <div style="margin:12px 16px;background:var(--primary-light);border:1px solid rgba(108,58,232,0.15);border-radius:var(--radius-lg);padding:14px">
      <p style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px">Status Kulit Terkini</p>
      <div style="display:flex;gap:0;justify-content:space-around">
        <div style="text-align:center">
          <p style="font-size:20px;font-weight:800;color:var(--primary)">74</p>
          <p style="font-size:10px;color:var(--text-muted)">Skor Kulit</p>
        </div>
        <div style="width:1px;background:rgba(108,58,232,0.15)"></div>
        <div style="text-align:center">
          <p style="font-size:20px;font-weight:800;color:var(--info)">52%</p>
          <p style="font-size:10px;color:var(--text-muted)">Hidrasi</p>
        </div>
        <div style="width:1px;background:rgba(108,58,232,0.15)"></div>
        <div style="text-align:center">
          <p style="font-size:20px;font-weight:800;color:var(--warning)">18</p>
          <p style="font-size:10px;color:var(--text-muted)">Hari Streak</p>
        </div>
      </div>
    </div>

    <div class="profile-menu">
      <div class="menu-group">
        <p class="menu-group-title">Akun &amp; Profil</p>
        <div class="menu-item">
          <div class="menu-icon" style="background:var(--primary-light);color:var(--primary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="menu-text"><p>Informasi Pribadi</p><p>Nama, email, dan nomor HP</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item">
          <div class="menu-icon" style="background:var(--info-bg);color:var(--info)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <div class="menu-text"><p>Profil Kulit</p><p>Jenis kulit dan masalah</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item">
          <div class="menu-icon" style="background:var(--warning-bg);color:var(--warning)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
          <div class="menu-text"><p>Notifikasi</p><p>Pengaturan reminder dan tips</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
      </div>

      <div class="menu-group">
        <p class="menu-group-title">Aktivitas Personal</p>
        <div class="menu-item" onclick="navigate('progress')">
          <div class="menu-icon" style="background:var(--success-bg);color:var(--success)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div class="menu-text"><p>Progres Kulit</p><p>Lihat perkembangan wajahmu</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item" onclick="navigate('diary')">
          <div class="menu-icon" style="background:var(--primary-light);color:var(--primary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
          </div>
          <div class="menu-text"><p>Jurnal Skincare</p><p>Catat rutinitas hari ini</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item" onclick="navigate('shelf')">
          <div class="menu-icon" style="background:var(--info-bg);color:var(--info)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path></svg>
          </div>
          <div class="menu-text"><p>Rak Skincare Virtual</p><p>Kelola produk yang kamu pakai</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item" onclick="navigate('history')">
          <div class="menu-icon" style="background:var(--success-bg);color:var(--success)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </div>
          <div class="menu-text"><p>Riwayat Transaksi</p><p>Mutasi koin & langganan AI</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
      </div>

      <div class="menu-group">
        <p class="menu-group-title">Lainnya</p>
        <div class="menu-item" onclick="navigate('premium')">
          <div class="menu-icon" style="background:var(--warning-bg);color:var(--warning)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <div class="menu-text"><p>SkinScan Premium</p><p>Upgrade untuk fitur lengkap</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item">
          <div class="menu-icon" style="background:var(--bg-elevated);color:var(--text-secondary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </div>
          <div class="menu-text"><p>Pengaturan</p><p>Privasi dan keamanan</p></div>
          <div class="menu-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-item" onclick="handleLogout()">
          <div class="menu-icon" style="background:var(--danger-bg);color:var(--danger)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </div>
          <div class="menu-text"><p style="color:var(--danger)">Keluar</p></div>
        </div>
      </div>
    </div>
    <p style="text-align:center;font-size:11px;color:var(--text-muted);padding:4px 0 20px">SkinScan v1.0.0</p>
  </div>`;
};

function handleLogout() {
  if (typeof showModal !== 'undefined') {
    showModal({
      title: 'Keluar?',
      message: 'Apakah kamu yakin ingin keluar dari akunmu?',
      type: 'confirm',
      confirmText: 'Ya, Keluar',
      onConfirm: () => window.location.href = 'login.html'
    });
  } else {
    if (confirm('Yakin ingin keluar?')) window.location.href = 'login.html';
  }
}
