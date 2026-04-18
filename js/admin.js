const adminData = {
  users: [
    { name: 'Jessy', email: 'jessy@mail.com', plan: 'Flawless', coins: 150, status: 'Aktif' },
    { name: 'Anis Nurhidayah', email: 'anis.nur@email.com', plan: 'Glow', coins: 45, status: 'Aktif' },
    { name: 'Siti Rahayu', email: 'siti.rahayu@email.com', plan: 'Free', coins: 10, status: 'Aktif' },
    { name: 'Budi Skincare', email: 'budi99@email.com', plan: 'Free', coins: 0, status: 'Suspended' }
  ],
  rules: [
    { item1: 'Retinol', item2: 'AHA BHA', level: 'Danger', desc: 'Sangat iritatif jika digabung malam yang sama.' },
    { item1: 'Vitamin C', item2: 'Niacinamide', level: 'Warning', desc: 'Bisa mengurangi efektivitas bagi kulit sensitif.' },
    { item1: 'Salicylic Acid', item2: 'Ceramide', level: 'Safe', desc: 'Aman dan sangat direkomendasikan untuk barier kulit.' }
  ],
  reports: [
    { user: 'Anonim99', text: 'Produk ini bikin muka gatal hiyyy bau sampah', reason: 'Spam/Toxic', time: '1 jam lalu' },
    { user: 'KikiCantik', text: 'Beli di link shopee ini diskon 90% klik!!', reason: 'Promosi Ilegal', time: '3 jam lalu' }
  ]
};

function switchAdminTab(tabId) {
  // Update sidebar visual
  document.querySelectorAll('.admin-nav-item').forEach(el => {
    el.className = el.dataset.tab === tabId ? 'admin-nav-item active' : 'admin-nav-item';
  });

  // Render content
  const titleEl = document.getElementById('adminPageTitle');
  const workspace = document.getElementById('adminWorkspace');

  titleEl.innerHTML = getTabTitle(tabId);
  workspace.innerHTML = window.adminPages[tabId]();

  // Auto-close drawer on mobile after selecting a tab
  if (window.innerWidth <= 768 && typeof closeAdminDrawer === 'function') {
    closeAdminDrawer();
  }
}

function getTabTitle(tabId) {
  switch(tabId) {
    case 'overview':       return 'Overview Hari Ini';
    case 'users':          return 'Manajemen Pengguna';
    case 'analytics':      return 'Analitik Scan & AI';
    case 'finance':        return 'Keuangan & Subskripsi';
    case 'ai_rules':       return 'Aturan Bahan AI (Rules Engine)';
    case 'products':       return 'Manajemen Paket & Monetisasi';
    case 'marketplace':    return 'Manajemen Marketplace';
    case 'content':        return 'Konten & Tips Harian';
    case 'chatbot':        return 'Monitor Chatbot';
    case 'settings_api':   return 'Mesin AI & Pengaturan API';
    case 'moderation':     return 'Moderasi Komunitas';
    case 'health':         return 'Status & Kesehatan Sistem';
    case 'notifications':  return 'Notifikasi & Broadcast';
    case 'promo':          return 'Promo & Voucher';
    case 'admin_roles':    return 'Manajemen Admin & Role';
    case 'audit_log':      return 'Audit Log Aktivitas';
    case 'gamification':   return 'Badge & Gamifikasi';
    case 'feedback':       return 'Feedback & Rating Pengguna';
    case 'shelf_analytics':return 'Virtual Shelf & Progress Agregat';
    default:               return 'Admin Panel';
  }
}

window.adminPages = {
  overview: () => `
    <div class="stat-grid">
      <div class="stat-card">
        <p class="stat-title">Pendapatan Koin & Paket</p>
        <p class="stat-value">Rp 4.520.000</p>
        <div class="stat-trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> +12%</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Total API Call (Scan Wajah)</p>
        <p class="stat-value">1,248x</p>
        <div class="stat-trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> +5%</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Pengguna Premium Aktif</p>
        <p class="stat-value">342</p>
        <div class="stat-trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> +18 User Baru</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Pelanggaran Komunitas</p>
        <p class="stat-value" style="color:var(--danger)">${adminData.reports.length}</p>
        <div class="stat-trend down" style="cursor:pointer" onclick="switchAdminTab('moderation')">butuh moderasi</div>
      </div>
    </div>
    <h2 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Transaksi Langganan Terbaru (Live)</h2>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr><th>Pengguna</th><th>Paket / Koin</th><th>Metode Bayar</th><th>Waktu</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Pengguna"><div style="font-weight:700">Anis Nurhidayah</div><div style="font-size:12px;color:var(--text-muted)">anis.nur@email.com</div></td>
            <td data-label="Paket / Koin"><span style="background:var(--warning-bg);color:var(--warning);padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700">Flawless (Rp 79k)</span></td>
            <td data-label="Metode Bayar">GoPay</td><td data-label="Waktu">10:45 AM</td><td data-label="Status"><span style="color:var(--success);font-weight:700;font-size:12px">Berhasil</span></td>
          </tr>
          <tr>
            <td data-label="Pengguna"><div style="font-weight:700">Siti Rahayu</div><div style="font-size:12px;color:var(--text-muted)">siti.rahayu@email.com</div></td>
            <td data-label="Paket / Koin"><span style="background:var(--info-bg);color:var(--info);padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700">100 Koin (Rp 15k)</span></td>
            <td data-label="Metode Bayar">ShopeePay</td><td data-label="Waktu">09:12 AM</td><td data-label="Status"><span style="color:var(--success);font-weight:700;font-size:12px">Berhasil</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,

  users: () => `
    <div style="display:flex;justify-content:flex-end;margin-bottom:16px">
      <input type="text" placeholder="Cari email user..." style="padding:10px 16px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-input);color:var(--text-primary);width:300px;font-family:inherit">
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead><tr><th>Informasi User</th><th>Paket Langganan</th><th>Saldo Koin</th><th>Status Akun</th><th>Aksi</th></tr></thead>
        <tbody>
          ${adminData.users.map(u => `
            <tr>
              <td data-label="Informasi User"><div style="font-weight:700">${u.name}</div><div style="font-size:12px;color:var(--text-muted)">${u.email}</div></td>
              <td data-label="Paket Langganan"><span style="background:var(--bg-elevated);color:var(--text-primary);padding:4px 8px;border-radius:6px;font-size:11px;font-weight:700">${u.plan}</span></td>
              <td data-label="Saldo Koin" style="font-weight:800;color:var(--warning)">${u.coins} <span style="font-size:10px;font-weight:600">🪙</span></td>
              <td data-label="Status Akun">
                <span style="color:${u.status === 'Aktif' ? 'var(--success)' : 'var(--danger)'};font-weight:700;font-size:12px">
                  ${u.status}
                </span>
              </td>
              <td data-label="Aksi">
                <div style="display:flex;gap:8px">
                  <button class="btn btn-sm" style="background:var(--primary-light);color:var(--primary)" onclick="alert('Beri koin ke ${u.name}')">Beri Koin</button>
                  <button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger)" onclick="alert('Suspend: ${u.name}')">Suspend</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `,

  finance: () => `
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;margin-bottom:24px">
      <h3 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:20px">Grafik Pertumbuhan Revenue</h3>
      <div style="display:flex;align-items:flex-end;gap:20px;height:200px;padding-top:20px;border-bottom:1px solid var(--border);border-left:1px solid var(--border);padding-left:10px">
        <div style="width:40px;background:var(--primary);height:40%;border-top-left-radius:4px;border-top-right-radius:4px"></div>
        <div style="width:40px;background:var(--primary);height:60%;border-top-left-radius:4px;border-top-right-radius:4px"></div>
        <div style="width:40px;background:var(--primary);height:50%;border-top-left-radius:4px;border-top-right-radius:4px"></div>
        <div style="width:40px;background:var(--primary);height:90%;border-top-left-radius:4px;border-top-right-radius:4px;position:relative"><span style="position:absolute;top:-24px;left:-6px;font-size:10px;background:var(--bg-elevated);padding:2px 6px;border-radius:4px;color:var(--text-primary)">Hari Ini</span></div>
      </div>
      <div style="display:flex;gap:20px;padding-left:10px;margin-top:10px;font-size:12px;color:var(--text-muted)">
        <div style="width:40px;text-align:center">11 Apr</div><div style="width:40px;text-align:center">12 Apr</div><div style="width:40px;text-align:center">13 Apr</div><div style="width:40px;text-align:center">14 Apr</div>
      </div>
    </div>
    
    <div style="display:flex;flex-wrap:wrap;gap:24px;margin-top:24px">
      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <h3 style="font-size:14px;font-weight:700;color:var(--text-primary);margin-bottom:16px">Rincian Saldo Masuk</h3>
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:12px">
          <span style="color:var(--text-secondary);font-size:13px">Pendapatan Paket Flawless</span>
          <span style="font-weight:700;color:var(--text-primary)">Rp 12.500.000</span>
        </div>
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:12px">
          <span style="color:var(--text-secondary);font-size:13px">Pendapatan Paket Glow</span>
          <span style="font-weight:700;color:var(--text-primary)">Rp 6.300.000</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding-bottom:12px">
          <span style="color:var(--text-secondary);font-size:13px">Top Up Koin Satuan</span>
          <span style="font-weight:700;color:var(--text-primary)">Rp 2.100.000</span>
        </div>
      </div>
      
      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <h3 style="font-size:14px;font-weight:700;color:var(--text-primary);margin-bottom:16px">Platform Pembayaran</h3>
        <div style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="color:var(--text-secondary)">GoPay (60%)</span><span style="font-weight:700;color:var(--text-primary)">1.240 Trx</span></div>
          <div style="width:100%;height:6px;background:var(--bg-elevated);border-radius:10px"><div style="width:60%;height:100%;background:#00AED6;border-radius:10px"></div></div>
        </div>
        <div style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="color:var(--text-secondary)">ShopeePay (25%)</span><span style="font-weight:700;color:var(--text-primary)">425 Trx</span></div>
          <div style="width:100%;height:6px;background:var(--bg-elevated);border-radius:10px"><div style="width:25%;height:100%;background:#EE4D2D;border-radius:10px"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="color:var(--text-secondary)">BCA / Mandiri VA (15%)</span><span style="font-weight:700;color:var(--text-primary)">210 Trx</span></div>
          <div style="width:100%;height:6px;background:var(--bg-elevated);border-radius:10px"><div style="width:15%;height:100%;background:#0066AE;border-radius:10px"></div></div>
        </div>
      </div>
    </div>
  `,

  ai_rules: () => `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <p style="font-size:14px;color:var(--text-secondary)">Aturan ini menjadi otak bagi "Smart Routine Builder".</p>
      <button class="btn btn-sm" style="background:var(--primary);color:var(--text-white)">+ Tambah Rule Baru</button>
    </div>
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead><tr><th>Bahan A</th><th>Bahan B</th><th>Tingkat Interaksi</th><th>Deskripsi / Notif Edukasi</th><th>Aksi</th></tr></thead>
        <tbody>
          ${adminData.rules.map(r => `
            <tr>
              <td data-label="Bahan A" style="font-weight:700;color:var(--text-primary)">${r.item1}</td>
              <td data-label="Bahan B" style="font-weight:700;color:var(--text-primary)">${r.item2}</td>
              <td data-label="Interaksi">
                <span style="font-size:11px;font-weight:700;padding:4px 8px;border-radius:100px;
                  ${r.level==='Danger'?'background:var(--danger-bg);color:var(--danger)':
                    r.level==='Warning'?'background:var(--warning-bg);color:var(--warning)':
                    'background:var(--success-bg);color:var(--success)'}">
                  ${r.level}
                </span>
              </td>
              <td data-label="Deskripsi" style="font-size:13px;color:var(--text-secondary);max-width:300px">${r.desc}</td>
              <td data-label="Aksi"><button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-primary)">Edit</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `,

  moderation: () => `
    <div style="display:flex;flex-direction:column;gap:16px">
      ${adminData.reports.map(rep => `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:20px;box-shadow:var(--shadow-xs)">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:12px">
            <div style="flex:1;min-width:0">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px">
                <span style="font-weight:800;color:var(--text-primary);font-size:15px">@${rep.user}</span>
                <span style="font-size:10px;background:var(--danger-bg);color:var(--danger);padding:2px 8px;border-radius:4px;font-weight:700;white-space:nowrap">⚑ ${rep.reason}</span>
                <span style="font-size:11px;color:var(--text-muted);white-space:nowrap">${rep.time}</span>
              </div>
              <div style="background:var(--bg-elevated);border-left:3px solid var(--danger);padding:10px 14px;border-radius:4px;font-size:13px;color:var(--text-secondary);line-height:1.5">
                "${rep.text}"
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;flex-shrink:0">
              <button class="btn btn-sm" style="background:var(--danger);color:white;white-space:nowrap" onclick="alert('Post dihapus!')">Hapus & Banned</button>
              <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-secondary);white-space:nowrap">Abaikan</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `,

  products: () => `
    <div style="display:flex;flex-wrap:wrap;gap:24px">
      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow-xs)">
        <h3 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Paket Langganan (SKU)</h3>
        
        <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div><span style="background:var(--warning-bg);color:var(--warning);padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700">Flawless Tier</span></div>
            <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-secondary)">Edit Harga</button>
          </div>
          <p style="font-size:24px;font-weight:800;color:var(--text-primary)">Rp 79.000 <span style="font-size:12px;color:var(--text-muted);font-weight:500">/ bulan</span></p>
          <p style="font-size:12px;color:var(--text-secondary);margin-top:4px">Benefit: Bebas Iklan, Unlimited Scan AI, Full Chatbot Access.</p>
        </div>

        <div style="border:1px solid var(--border);border-radius:var(--radius);padding:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div><span style="background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700">Glow Tier</span></div>
            <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-secondary)">Edit Harga</button>
          </div>
          <p style="font-size:24px;font-weight:800;color:var(--text-primary)">Rp 29.000 <span style="font-size:12px;color:var(--text-muted);font-weight:500">/ bulan</span></p>
          <p style="font-size:12px;color:var(--text-secondary);margin-top:4px">Benefit: 15x Scan, 30x Cek Bahan.</p>
        </div>
      </div>

      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow-xs)">
        <h3 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Toko Koin (Top Up)</h3>
        <button class="btn btn-sm" style="background:var(--primary);color:var(--text-white);width:100%;margin-bottom:16px">+ Tambah Pecahan Baru</button>
        
        <div class="admin-table-inline-wrapper" style="border-radius:0;border-left:none;border-right:none;border-bottom:none">
        <table class="admin-table" style="font-size:12px;width:100%">
          <tr>
            <td data-label="Jumlah" style="font-weight:800;color:var(--warning)">300 🪙</td>
            <td data-label="Harga" style="font-weight:700;color:var(--text-primary)">Rp 35.000</td>
            <td data-label="Aksi" style="text-align:right"><span style="color:var(--primary);cursor:pointer;font-weight:700">Edit</span></td>
          </tr>
          <tr>
            <td data-label="Jumlah" style="font-weight:800;color:var(--warning)">100 🪙</td>
            <td data-label="Harga" style="font-weight:700;color:var(--text-primary)">Rp 15.000</td>
            <td data-label="Aksi" style="text-align:right"><span style="color:var(--primary);cursor:pointer;font-weight:700">Edit</span></td>
          </tr>
        </table>
        </div>
      </div>
    </div>
  `,

  settings_api: () => `
    <div style="display:flex;flex-wrap:wrap;gap:24px">
      <!-- API Keys Panel -->
      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow-xs)">
        <h3 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:20px;display:flex;align-items:center;gap:8px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          Integrasi Pihak Ketiga (Keys)
        </h3>
        
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Weather API Key (UV Index)</label>
          <input type="password" value="sk_weather_83xj3k1ll_99aa" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);font-family:monospace;outline:none;box-sizing:border-box">
        </div>
        
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Vision AI Engine API Key (Tensor/Google)</label>
          <input type="password" value="AIzaSyB_128xkkJ-as11LLk1lkkasd_x" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);font-family:monospace;outline:none;box-sizing:border-box">
        </div>

        <div style="margin-bottom:24px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Chatbot API Endpoint (LLM)</label>
          <input type="text" value="https://api.openai.com/v1/chat/completions" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);font-family:monospace;outline:none;box-sizing:border-box">
        </div>
        <button class="btn btn-sm" style="background:var(--primary);color:var(--text-white);width:100%">Simpan Kredensial</button>
      </div>

      <!-- AI Hyperparameters Panel -->
      <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow-xs)">
        <h3 style="font-size:16px;font-weight:800;color:var(--text-primary);margin-bottom:20px;display:flex;align-items:center;gap:8px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          Hyperparameter & Persona Bot
        </h3>
        
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Model LLM Default</label>
          <select style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none">
            <option>GPT-4o (Akurasi Tinggi)</option>
            <option selected>Gemini 3.0 Flash (Cepat & Menyeluruh)</option>
            <option>Claude 3.5 Sonnet (Empati & Tone Lembut)</option>
          </select>
        </div>

        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">AI Temperature (Kreativitas) : <span style="color:var(--primary)">0.3</span></label>
          <input type="range" min="0" max="1" step="0.1" value="0.3" style="width:100%;accent-color:var(--primary)">
          <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted);margin-top:4px"><span>Baku (0.0)</span><span>Eksploratif (1.0)</span></div>
        </div>

        <div style="margin-bottom:24px">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">System Prompt (Instruksi Dasar AI)</label>
          <textarea rows="4" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none;font-size:13px;resize:vertical;line-height:1.5;box-sizing:border-box">Anda adalah SkinBot, seorang spesialis perawatan kulit virtual yang ramah, sopan, dan berempati. Gunakan nada menenangkan dan hindari bahasa teknis rumit. Jangan memberikan anjuran medis, anjurkan pengguna untuk ke dokter jika kulitnya iritasi.</textarea>
        </div>
        
        <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-primary);width:100%">Simpan Konfigurasi AI</button>
      </div>
    </div>
  `,

  // ============================================================
  // TAB BARU: ANALITIK SCAN & AI
  // ============================================================
  analytics: () => `
    <div class="stat-grid" style="margin-bottom:24px">
      <div class="stat-card">
        <p class="stat-title">Total Scan Wajah</p>
        <p class="stat-value">8,412</p>
        <div class="stat-trend up">▲ +9% bulan ini</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Cek Bahan Produk</p>
        <p class="stat-value">5,867</p>
        <div class="stat-trend up">▲ +14%</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Rata-rata Akurasi AI</p>
        <p class="stat-value">91.4%</p>
        <div class="stat-trend up">▲ Stabil</div>
      </div>
      <div class="stat-card">
        <p class="stat-title">Error Rate API</p>
        <p class="stat-value" style="color:var(--danger)">0.8%</p>
        <div class="stat-trend down">▼ Perlu perhatian</div>
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:24px;margin-bottom:24px">
      <!-- Tipe Kulit Terbanyak -->
      <div style="flex:1 1 260px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Distribusi Tipe Kulit User</h3>
        ${[['Berminyak','55%','var(--primary)'],['Normal','22%','var(--success)'],['Kering','15%','var(--warning)'],['Kombinasi','8%','var(--info)']].map(([label,pct,color])=>`
          <div style="margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
              <span style="color:var(--text-secondary)">${label}</span>
              <span style="font-weight:700;color:var(--text-primary)">${pct}</span>
            </div>
            <div style="width:100%;height:8px;background:var(--bg-elevated);border-radius:10px">
              <div style="width:${pct};height:100%;background:${color};border-radius:10px"></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Bahan Paling Sering Dicek -->
      <div style="flex:1 1 260px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Bahan Paling Sering Dicek</h3>
        ${[['Retinol','2,341x'],['Niacinamide','1,892x'],['Salicylic Acid','1,204x'],['Hyaluronic Acid','987x'],['AHA/BHA','876x']].map(([b,c],i)=>`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="width:22px;height:22px;border-radius:50%;background:var(--primary-light);color:var(--primary);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center">${i+1}</span>
              <span style="font-size:13px;font-weight:600;color:var(--text-primary)">${b}</span>
            </div>
            <span style="font-size:12px;font-weight:700;color:var(--text-muted)">${c}</span>
          </div>
        `).join('')}
      </div>

      <!-- Masalah Kulit Terbanyak Terdeteksi -->
      <div style="flex:1 1 260px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Masalah Kulit Terdeteksi AI</h3>
        ${[['Bekas Jerawat','38%','var(--danger)'],['Jerawat Aktif','28%','var(--warning)'],['Pori Besar','18%','var(--primary)'],['Kusam / Dull','10%','var(--text-muted)'],['Lainnya','6%','var(--border)']].map(([label,pct,color])=>`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
            <div style="display:flex;align-items:center;gap:8px">
              <span style="width:10px;height:10px;border-radius:50%;background:${color};display:inline-block"></span>
              <span style="font-size:13px;color:var(--text-secondary)">${label}</span>
            </div>
            <span style="font-weight:700;color:var(--text-primary);font-size:13px">${pct}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Retensi & DAU -->
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
      <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:20px">Aktivitas Pengguna Harian (DAU) — 7 Hari Terakhir</h3>
      <div style="display:flex;align-items:flex-end;gap:12px;height:120px;border-bottom:1px solid var(--border);border-left:1px solid var(--border);padding-left:8px">
        ${[42,58,51,75,88,64,95].map((h,i)=>`
          <div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1">
            <div style="width:100%;background:var(--primary);height:${h}%;border-radius:4px 4px 0 0;opacity:${i===6?1:0.6}"></div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;gap:12px;padding-left:8px;margin-top:8px">
        ${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`
          <div style="flex:1;text-align:center;font-size:10px;color:var(--text-muted)">${d}</div>
        `).join('')}
      </div>
    </div>
  `,

  // ============================================================
  // TAB BARU: MANAJEMEN MARKETPLACE
  // ============================================================
  marketplace: () => {
    const products = [
      { name: 'Somethinc Niacinamide Serum', seller: 'BeautyStore_ID', price: 'Rp 89.000', status: 'Aktif', sold: 142 },
      { name: 'CeraVe Moisturizing Cream', seller: 'SkincareMall', price: 'Rp 210.000', status: 'Aktif', sold: 89 },
      { name: 'The Ordinary AHA 30%', seller: 'GlowLab.id', price: 'Rp 145.000', status: 'Review', sold: 0 },
      { name: 'Wardah Acnederm Serum', seller: 'HalalBeauty', price: 'Rp 65.000', status: 'Aktif', sold: 310 },
      { name: 'COSRX Snail Mucin 96%', seller: 'KBeautyID', price: 'Rp 280.000', status: 'Diblokir', sold: 12 },
    ];
    return `
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;align-items:center">
        <input type="text" placeholder="Cari produk atau seller..." style="flex:1;min-width:200px;padding:10px 16px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-input);color:var(--text-primary);font-family:inherit">
        <select style="padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none">
          <option>Semua Status</option><option>Aktif</option><option>Review</option><option>Diblokir</option>
        </select>
        <button class="btn btn-sm" style="background:var(--primary);color:white;white-space:nowrap">+ Tambah Produk</button>
      </div>
      <div class="admin-table-wrapper">
        <table class="admin-table">
          <thead><tr><th>Produk</th><th>Seller</th><th>Harga</th><th>Terjual</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${products.map(p => `
              <tr>
                <td data-label="Produk"><div style="font-weight:700;color:var(--text-primary)">${p.name}</div></td>
                <td data-label="Seller"><span style="font-size:12px;color:var(--text-secondary)">${p.seller}</span></td>
                <td data-label="Harga" style="font-weight:700">${p.price}</td>
                <td data-label="Terjual" style="color:var(--text-muted)">${p.sold}x</td>
                <td data-label="Status">
                  <span style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px;
                    ${p.status==='Aktif'?'background:var(--success-bg);color:var(--success)':
                      p.status==='Review'?'background:var(--warning-bg);color:var(--warning)':
                      'background:var(--danger-bg);color:var(--danger)'}">${p.status}</span>
                </td>
                <td data-label="Aksi">
                  <div style="display:flex;gap:6px">
                    ${p.status==='Review'?`<button class="btn btn-sm" style="background:var(--success-bg);color:var(--success);white-space:nowrap" onclick="alert('Produk disetujui!')">✓ Setujui</button>`:''}
                    <button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger);white-space:nowrap" onclick="alert('Produk diblokir')">Blokir</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  // ============================================================
  // TAB BARU: KONTEN & TIPS HARIAN
  // ============================================================
  content: () => {
    const tips = [
      { id: 1, title: 'Bahaya Tidur Tidak Bersih Makeup', category: 'Edukasi', status: 'Tayang', views: '4.2k', date: '17 Apr' },
      { id: 2, title: 'SPF 30 vs SPF 50: Mana yang Lebih Baik?', category: 'Tutorial', status: 'Tayang', views: '6.8k', date: '16 Apr' },
      { id: 3, title: 'Rutinitas Pagi 5 Langkah untuk Kulit Berminyak', category: 'Rutinitas', status: 'Draft', views: '-', date: '15 Apr' },
      { id: 4, title: 'Cara Memilih Sunscreen untuk Kulit Gelap', category: 'Tutorial', status: 'Tayang', views: '3.1k', date: '14 Apr' },
      { id: 5, title: 'Retinol untuk Pemula: Dosis & Cara Pakai Aman', category: 'Edukasi', status: 'Jadwal', views: '-', date: '18 Apr' },
    ];
    return `
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;align-items:center">
        <input type="text" placeholder="Cari judul artikel / tips..." style="flex:1;min-width:200px;padding:10px 16px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-input);color:var(--text-primary);font-family:inherit">
        <select style="padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none">
          <option>Semua Kategori</option><option>Edukasi</option><option>Tutorial</option><option>Rutinitas</option>
        </select>
        <button class="btn btn-sm" style="background:var(--primary);color:white;white-space:nowrap">+ Tulis Tips Baru</button>
      </div>

      <div class="admin-table-wrapper">
        <table class="admin-table">
          <thead><tr><th>Judul Konten</th><th>Kategori</th><th>Tayang</th><th>Views</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${tips.map(t => `
              <tr>
                <td data-label="Judul"><div style="font-weight:700;color:var(--text-primary)">${t.title}</div></td>
                <td data-label="Kategori"><span style="font-size:11px;background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:4px;font-weight:600">${t.category}</span></td>
                <td data-label="Tayang" style="color:var(--text-muted);font-size:12px">${t.date}</td>
                <td data-label="Views" style="font-weight:700;color:var(--text-primary)">${t.views}</td>
                <td data-label="Status">
                  <span style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px;
                    ${t.status==='Tayang'?'background:var(--success-bg);color:var(--success)':
                      t.status==='Draft'?'background:var(--bg-elevated);color:var(--text-muted)':
                      'background:var(--warning-bg);color:var(--warning)'}">${t.status}</span>
                </td>
                <td data-label="Aksi">
                  <div style="display:flex;gap:6px">
                    <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-primary)" onclick="alert('Edit: ${t.title}')">Edit</button>
                    <button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger)" onclick="alert('Hapus: ${t.title}')">Hapus</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  // ============================================================
  // TAB BARU: MONITOR CHATBOT
  // ============================================================
  chatbot: () => {
    const topQ = [
      { q: 'Apakah retinol aman untuk ibu hamil?', count: 312, tag: 'Keamanan' },
      { q: 'Apa bedanya AHA dan BHA?', count: 289, tag: 'Edukasi' },
      { q: 'Cara menghilangkan bekas jerawat dengan cepat', count: 245, tag: 'Perawatan' },
      { q: 'Rekomendasi serum untuk kulit berminyak', count: 198, tag: 'Rekomendasi' },
      { q: 'Bolehkah pakai Vitamin C di malam hari?', count: 174, tag: 'Rutinitas' },
    ];
    return `
      <div class="stat-grid" style="margin-bottom:24px">
        <div class="stat-card">
          <p class="stat-title">Total Chat Hari Ini</p>
          <p class="stat-value">1,842</p>
          <div class="stat-trend up">▲ +22%</div>
        </div>
        <div class="stat-card">
          <p class="stat-title">Rata-rata Pesan / Sesi</p>
          <p class="stat-value">6.4</p>
          <div class="stat-trend up">▲ Baik</div>
        </div>
        <div class="stat-card">
          <p class="stat-title">Sesi Eskalasi ke Manusia</p>
          <p class="stat-value">34</p>
          <div class="stat-trend down">▼ 1.8% sesi</div>
        </div>
        <div class="stat-card">
          <p class="stat-title">Rating Kepuasan Bot</p>
          <p class="stat-value">4.6 ⭐</p>
          <div class="stat-trend up">▲ dari 5.0</div>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:24px">
        <!-- Pertanyaan Populer -->
        <div style="flex:2 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">🔥 Top Pertanyaan Pengguna</h3>
          ${topQ.map((q,i) => `
            <div style="display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)">
              <span style="width:24px;height:24px;border-radius:50%;background:${i===0?'var(--warning)':i===1?'var(--text-muted)':'var(--bg-elevated)'};color:${i<2?'white':'var(--text-muted)'};font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0">${i+1}</span>
              <div style="flex:1;min-width:0">
                <p style="font-size:13px;font-weight:600;color:var(--text-primary);margin-bottom:4px">${q.q}</p>
                <span style="font-size:10px;background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:4px;font-weight:600">${q.tag}</span>
              </div>
              <span style="font-size:12px;font-weight:800;color:var(--text-muted);white-space:nowrap">${q.count}x</span>
            </div>
          `).join('')}
        </div>

        <!-- System Prompt Live Editor -->
        <div style="flex:1 1 260px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:4px">⚙️ System Prompt Aktif</h3>
          <p style="font-size:11px;color:var(--text-muted);margin-bottom:12px">Instruksi dasar kepribadian SkinBot</p>
          <textarea rows="7" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none;font-size:12px;resize:vertical;line-height:1.5;box-sizing:border-box">Anda adalah SkinBot, seorang spesialis perawatan kulit virtual yang ramah, sopan, dan berempati. Gunakan nada menenangkan dan hindari bahasa teknis rumit. Jangan memberikan anjuran medis, anjurkan pengguna untuk ke dokter jika kulitnya iritasi.</textarea>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn btn-sm" style="background:var(--primary);color:white;flex:1" onclick="alert('Prompt disimpan!')">Simpan & Deploy</button>
            <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-muted)" onclick="alert('Reset ke default')">Reset</button>
          </div>

          <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)">
            <p style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:10px">Topik yang Tidak Bisa Dijawab Bot</p>
            ${['Harga produk spesifik','Diagnosis medis resmi','Info kontak dokter'].map(t=>`
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                <span style="width:6px;height:6px;border-radius:50%;background:var(--danger);flex-shrink:0"></span>
                <span style="font-size:12px;color:var(--text-secondary)">${t}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },
  // ============================================================
  // 1. HEALTH CHECK & STATUS SISTEM
  // ============================================================
  health: () => {
    const services = [
      { name: 'Vision AI (Scan Wajah)', status: 'Sehat', latency: '210ms', uptime: '99.8%', color: 'var(--success)' },
      { name: 'Chatbot LLM (Gemini)', status: 'Sehat', latency: '380ms', uptime: '99.5%', color: 'var(--success)' },
      { name: 'Weather API (UV Index)', status: 'Sehat', latency: '95ms', uptime: '100%', color: 'var(--success)' },
      { name: 'Database (Firestore)', status: 'Sehat', latency: '12ms', uptime: '100%', color: 'var(--success)' },
      { name: 'Payment Gateway', status: 'Degraded', latency: '1,240ms', uptime: '97.2%', color: 'var(--warning)' },
      { name: 'Push Notification', status: 'Sehat', latency: '88ms', uptime: '99.9%', color: 'var(--success)' },
    ];
    const incidents = [
      { time: '17 Apr 14:22', desc: 'Payment Gateway timeout spike (5 menit)', level: 'Warning' },
      { time: '15 Apr 09:10', desc: 'Vision AI cold start delay saat deploy ulang', level: 'Info' },
      { time: '12 Apr 03:44', desc: 'DB connection pool exhausted — auto-recovered', level: 'Error' },
    ];
    return `
      <div class="stat-grid" style="margin-bottom:24px">
        <div class="stat-card"><p class="stat-title">Layanan Aktif</p><p class="stat-value" style="color:var(--success)">5/6</p><div class="stat-trend up">▲ 1 Degraded</div></div>
        <div class="stat-card"><p class="stat-title">Uptime 30 Hari</p><p class="stat-value">99.4%</p><div class="stat-trend up">▲ Sangat Baik</div></div>
        <div class="stat-card"><p class="stat-title">Avg API Latency</p><p class="stat-value">171ms</p><div class="stat-trend up">▲ Normal</div></div>
        <div class="stat-card"><p class="stat-title">Insiden Bulan Ini</p><p class="stat-value" style="color:var(--warning)">3</p><div class="stat-trend down">▼ Perlu dicek</div></div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:24px">
        <div style="flex:2 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">Status Layanan Real-Time</h3>
          ${services.map(s => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)">
              <div style="display:flex;align-items:center;gap:10px">
                <span style="width:8px;height:8px;border-radius:50%;background:${s.color};flex-shrink:0"></span>
                <span style="font-size:13px;font-weight:600;color:var(--text-primary)">${s.name}</span>
              </div>
              <div style="display:flex;gap:16px;align-items:center">
                <span style="font-size:11px;color:var(--text-muted)">${s.latency}</span>
                <span style="font-size:11px;color:var(--text-muted)">${s.uptime}</span>
                <span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:100px;background:${s.status==='Sehat'?'var(--success-bg)':'var(--warning-bg)'};color:${s.color}">${s.status}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="flex:1 1 250px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">🔔 Insiden Terakhir</h3>
          ${incidents.map(i => `
            <div style="padding:12px 0;border-bottom:1px solid var(--border)">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
                <span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:100px;background:${i.level==='Error'?'var(--danger-bg)':i.level==='Warning'?'var(--warning-bg)':'var(--primary-light)'};color:${i.level==='Error'?'var(--danger)':i.level==='Warning'?'var(--warning)':'var(--primary)'}">${i.level}</span>
                <span style="font-size:11px;color:var(--text-muted)">${i.time}</span>
              </div>
              <p style="font-size:12px;color:var(--text-secondary);line-height:1.4">${i.desc}</p>
            </div>
          `).join('')}
          <button class="btn btn-sm" style="width:100%;margin-top:16px;background:var(--bg-elevated);color:var(--text-secondary)">Lihat Semua Insiden</button>
        </div>
      </div>
    `;
  },

  // ============================================================
  // 2. NOTIFIKASI & BROADCAST
  // ============================================================
  notifications: () => {
    const history = [
      { title: 'Promo Ramadan: Diskon 30%!', target: 'Semua User', sent: '1.842', time: '15 Apr 09:00', status: 'Terkirim' },
      { title: 'Fitur Baru: Scan Bahan Produk 2.0', target: 'Free User', sent: '986', time: '12 Apr 11:30', status: 'Terkirim' },
      { title: 'Reminder: Rutinitas Malam Hari', target: 'Premium', sent: '342', time: '10 Apr 20:00', status: 'Terkirim' },
      { title: 'Tips Minggu Ini: SPF Guide', target: 'Semua User', sent: '-', time: '18 Apr 08:00', status: 'Terjadwal' },
    ];
    return `
      <div style="display:flex;flex-wrap:wrap;gap:24px;margin-bottom:24px">
        <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">✉️ Kirim Broadcast Baru</h3>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Judul Notifikasi</label>
          <input type="text" placeholder="Contoh: Promo Akhir Bulan!" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:14px;box-sizing:border-box;font-family:inherit">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Isi Pesan</label>
          <textarea rows="3" placeholder="Tulis pesan singkat yang menarik..." style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:14px;box-sizing:border-box;font-family:inherit;resize:vertical"></textarea>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Target Penerima</label>
          <select style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:14px;outline:none">
            <option>Semua User</option><option>User Premium (Flawless)</option><option>User Glow</option><option>User Free</option>
          </select>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Jadwalkan (opsional)</label>
          <input type="datetime-local" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:16px;box-sizing:border-box">
          <div style="display:flex;gap:10px">
            <button class="btn btn-sm" style="flex:1;background:var(--primary);color:white" onclick="alert('Notifikasi dikirim!')">Kirim Sekarang</button>
            <button class="btn btn-sm" style="flex:1;background:var(--bg-elevated);color:var(--text-secondary)" onclick="alert('Notifikasi dijadwalkan!')">Jadwalkan</button>
          </div>
        </div>

        <div style="flex:1 1 300px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">📋 Riwayat Broadcast</h3>
          ${history.map(n => `
            <div style="padding:12px 0;border-bottom:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px">
                <span style="font-size:13px;font-weight:700;color:var(--text-primary);flex:1">${n.title}</span>
                <span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:100px;white-space:nowrap;background:${n.status==='Terkirim'?'var(--success-bg)':'var(--warning-bg)'};color:${n.status==='Terkirim'?'var(--success)':'var(--warning)'}">${n.status}</span>
              </div>
              <div style="display:flex;gap:12px;font-size:11px;color:var(--text-muted)">
                <span>👥 ${n.target}</span><span>📨 ${n.sent} terkirim</span><span>🕐 ${n.time}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // ============================================================
  // 3. PROMO & VOUCHER
  // ============================================================
  promo: () => {
    const vouchers = [
      { code: 'GLOW30', disc: '30%', type: 'Paket Glow', used: 84, limit: 200, exp: '30 Apr 2026', status: 'Aktif' },
      { code: 'NEWUSER15', disc: 'Rp 15.000', type: 'Top Up Koin', used: 321, limit: 500, exp: '31 May 2026', status: 'Aktif' },
      { code: 'FLAWLESS50', disc: '50%', type: 'Paket Flawless', used: 50, limit: 50, exp: '17 Apr 2026', status: 'Habis' },
      { code: 'RAMADAN25', disc: '25%', type: 'Semua Paket', used: 198, limit: 300, exp: '01 Jun 2026', status: 'Aktif' },
    ];
    return `
      <div style="display:flex;flex-wrap:wrap;gap:24px">
        <div style="flex:1 1 280px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">🎟️ Buat Voucher Baru</h3>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Kode Voucher</label>
          <input type="text" placeholder="Contoh: SKINCARE20" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:12px;box-sizing:border-box;font-family:monospace;text-transform:uppercase">
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Tipe Diskon</label>
          <select style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:12px;outline:none">
            <option>Persentase (%)</option><option>Nominal Rupiah</option><option>Koin Gratis</option>
          </select>
          <div style="display:flex;gap:10px;margin-bottom:12px">
            <div style="flex:1">
              <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Nilai Diskon</label>
              <input type="number" placeholder="20" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);box-sizing:border-box">
            </div>
            <div style="flex:1">
              <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Batas Penggunaan</label>
              <input type="number" placeholder="100" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);box-sizing:border-box">
            </div>
          </div>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Berlaku Untuk</label>
          <select style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:12px;outline:none">
            <option>Semua Paket</option><option>Paket Flawless</option><option>Paket Glow</option><option>Top Up Koin</option>
          </select>
          <label style="font-size:12px;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:6px">Tanggal Kadaluarsa</label>
          <input type="date" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:16px;box-sizing:border-box">
          <button class="btn btn-sm" style="width:100%;background:var(--primary);color:white" onclick="alert('Voucher berhasil dibuat!')">+ Buat Voucher</button>
        </div>

        <div style="flex:2 1 300px">
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead><tr><th>Kode</th><th>Diskon</th><th>Berlaku Untuk</th><th>Dipakai</th><th>Exp</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${vouchers.map(v => `
                  <tr>
                    <td data-label="Kode"><code style="background:var(--bg-elevated);padding:2px 8px;border-radius:4px;font-size:12px;font-weight:800;color:var(--primary)">${v.code}</code></td>
                    <td data-label="Diskon" style="font-weight:800;color:var(--success)">${v.disc}</td>
                    <td data-label="Untuk" style="font-size:12px;color:var(--text-secondary)">${v.type}</td>
                    <td data-label="Dipakai">
                      <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">${v.used}/${v.limit}</div>
                      <div style="width:60px;height:4px;background:var(--bg-elevated);border-radius:10px"><div style="width:${Math.round(v.used/v.limit*100)}%;height:100%;background:${v.used>=v.limit?'var(--danger)':'var(--primary)'};border-radius:10px"></div></div>
                    </td>
                    <td data-label="Exp" style="font-size:12px;color:var(--text-muted)">${v.exp}</td>
                    <td data-label="Status"><span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:100px;background:${v.status==='Aktif'?'var(--success-bg)':'var(--danger-bg)'};color:${v.status==='Aktif'?'var(--success)':'var(--danger)'}">${v.status}</span></td>
                    <td data-label="Aksi"><button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger);white-space:nowrap">Nonaktifkan</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  // ============================================================
  // 4. MANAJEMEN ADMIN & ROLE
  // ============================================================
  admin_roles: () => {
    const admins = [
      { name: 'Jessy (Kamu)', email: 'jessy@skinscan.id', role: 'Super Admin', lastLogin: 'Baru saja', status: 'Aktif' },
      { name: 'Rina Wijaya', email: 'rina@skinscan.id', role: 'Content Admin', lastLogin: '2 jam lalu', status: 'Aktif' },
      { name: 'Dimas Finance', email: 'dimas@skinscan.id', role: 'Finance Admin', lastLogin: 'Kemarin', status: 'Aktif' },
      { name: 'Sari Moderator', email: 'sari@skinscan.id', role: 'Moderator', lastLogin: '3 hari lalu', status: 'Aktif' },
    ];
    const roleColors = { 'Super Admin':'var(--danger)', 'Content Admin':'var(--primary)', 'Finance Admin':'var(--success)', 'Moderator':'var(--warning)' };
    const roleBg = { 'Super Admin':'var(--danger-bg)', 'Content Admin':'var(--primary-light)', 'Finance Admin':'var(--success-bg)', 'Moderator':'var(--warning-bg)' };
    return `
      <div style="display:flex;flex-wrap:wrap;gap:24px">
        <div style="flex:2 1 300px">
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead><tr><th>Admin</th><th>Role / Akses</th><th>Login Terakhir</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${admins.map(a => `<tr>
                  <td data-label="Admin"><div style="font-weight:700">${a.name}</div><div style="font-size:11px;color:var(--text-muted)">${a.email}</div></td>
                  <td data-label="Role"><span style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px;background:${roleBg[a.role]||'var(--bg-elevated)'};color:${roleColors[a.role]||'var(--text-muted)'}">${a.role}</span></td>
                  <td data-label="Login" style="font-size:12px;color:var(--text-muted)">${a.lastLogin}</td>
                  <td data-label="Status"><span style="color:var(--success);font-size:12px;font-weight:700">${a.status}</span></td>
                  <td data-label="Aksi"><div style="display:flex;gap:6px">
                    <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-primary)">Ubah Role</button>
                    ${a.name.includes('Kamu')?'':'<button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger);white-space:nowrap">Cabut Akses</button>'}
                  </div></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div style="flex:1 1 250px;display:flex;flex-direction:column;gap:16px">
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:20px">
            <h3 style="font-size:13px;font-weight:800;color:var(--text-primary);margin-bottom:12px">➕ Undang Admin Baru</h3>
            <input type="email" placeholder="email@skinscan.id" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:10px;box-sizing:border-box;font-family:inherit">
            <select style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);margin-bottom:12px;outline:none">
              <option>Pilih Role...</option><option>Content Admin</option><option>Finance Admin</option><option>Moderator</option>
            </select>
            <button class="btn btn-sm" style="width:100%;background:var(--primary);color:white" onclick="alert('Undangan terkirim!')">Kirim Undangan</button>
          </div>
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:20px">
            <h3 style="font-size:13px;font-weight:800;color:var(--text-primary);margin-bottom:12px">🔑 Hak Akses per Role</h3>
            ${[['Super Admin','Akses penuh ke semua fitur admin'],['Content Admin','Artikel, Tips, Chatbot, Gamifikasi'],['Finance Admin','Keuangan, Produk, Promo & Voucher'],['Moderator','Moderasi Komunitas & Feedback']].map(([r,d])=>`
              <div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border)">
                <span style="font-size:11px;font-weight:700;color:var(--primary)">${r}</span>
                <p style="font-size:11px;color:var(--text-muted);margin-top:2px">${d}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // ============================================================
  // 5. AUDIT LOG
  // ============================================================
  audit_log: () => {
    const logs = [
      { actor: 'Jessy', action: 'Suspend akun user Budi Skincare', target: 'users/budi99', time: '17 Apr 19:45', type: 'User' },
      { actor: 'Rina Wijaya', action: 'Mempublikasikan artikel: Bahaya Tidur Tanpa Bersihkan Makeup', target: 'content/tip-001', time: '17 Apr 16:20', type: 'Konten' },
      { actor: 'Dimas Finance', action: 'Mengubah harga Paket Flawless dari Rp 69.000 → Rp 79.000', target: 'products/flawless', time: '17 Apr 14:10', type: 'Bisnis' },
      { actor: 'Jessy', action: 'Menambahkan rule bahan: Retinol + AHA BHA = Danger', target: 'ai_rules/rule-007', time: '17 Apr 11:00', type: 'AI' },
      { actor: 'Sari Moderator', action: 'Menghapus laporan @Anonim99 dan memblokir user', target: 'moderation/rep-012', time: '17 Apr 09:30', type: 'Moderasi' },
      { actor: 'Jessy', action: 'Memperbarui System Prompt SkinBot', target: 'settings/system-prompt', time: '16 Apr 22:15', type: 'Pengaturan' },
      { actor: 'Rina Wijaya', action: 'Menjadwalkan broadcast notifikasi: Tips Minggu Ini', target: 'notifications/notif-008', time: '16 Apr 18:00', type: 'Konten' },
      { actor: 'Dimas Finance', action: 'Membuat voucher baru: RAMADAN25', target: 'promo/voucher-005', time: '15 Apr 10:00', type: 'Bisnis' },
    ];
    const typeColor = { 'User':'var(--primary)', 'Konten':'var(--info)', 'Bisnis':'var(--success)', 'AI':'var(--warning)', 'Moderasi':'var(--danger)', 'Pengaturan':'var(--text-muted)' };
    const typeBg = { 'User':'var(--primary-light)', 'Konten':'var(--info-bg)', 'Bisnis':'var(--success-bg)', 'AI':'var(--warning-bg)', 'Moderasi':'var(--danger-bg)', 'Pengaturan':'var(--bg-elevated)' };
    return `
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;align-items:center">
        <select style="padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none">
          <option>Semua Tipe</option><option>User</option><option>Konten</option><option>Bisnis</option><option>AI</option><option>Moderasi</option>
        </select>
        <select style="padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary);outline:none">
          <option>Semua Admin</option><option>Jessy</option><option>Rina Wijaya</option><option>Dimas Finance</option><option>Sari Moderator</option>
        </select>
        <input type="date" style="padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-input);color:var(--text-primary)">
        <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-secondary);margin-left:auto" onclick="alert('Export CSV berhasil!')">⬇ Export CSV</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:0">
        ${logs.map((l,i) => `
          <div style="display:flex;gap:16px;padding:14px 0;border-bottom:1px solid var(--border);${i===0?'':''}">
            <div style="display:flex;flex-direction:column;align-items:center;gap:0;flex-shrink:0">
              <div style="width:10px;height:10px;border-radius:50%;background:${typeColor[l.type]||'var(--border)'};margin-top:4px"></div>
              ${i<logs.length-1?'<div style="width:1px;flex:1;background:var(--border);margin-top:4px"></div>':''}
            </div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px">
                <span style="font-size:13px;font-weight:700;color:var(--text-primary)">${l.actor}</span>
                <span style="font-size:10px;padding:2px 8px;border-radius:100px;background:${typeBg[l.type]};color:${typeColor[l.type]};font-weight:700">${l.type}</span>
              </div>
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:4px">${l.action}</p>
              <div style="display:flex;gap:10px;font-size:11px;color:var(--text-muted)">
                <span>🕐 ${l.time}</span>
                <code style="background:var(--bg-elevated);padding:1px 6px;border-radius:4px;font-size:10px">${l.target}</code>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  // ============================================================
  // 6. BADGE & GAMIFIKASI
  // ============================================================
  gamification: () => {
    const badges = [
      { name: 'Skin Rookie', icon: '🌱', desc: 'Selesaikan scan wajah pertama', earned: 1240, condition: '1x Scan Wajah' },
      { name: 'Ingredient Detective', icon: '🔍', desc: 'Cek 10 bahan produk berbeda', earned: 563, condition: '10x Cek Bahan' },
      { name: 'Streak Queen', icon: '🔥', desc: 'Login 7 hari berturut-turut', earned: 328, condition: '7-Day Streak' },
      { name: 'Glow Getter', icon: '✨', desc: 'Raih progress skincare 80%', earned: 142, condition: 'Progress ≥ 80%' },
      { name: 'Community Star', icon: '⭐', desc: 'Posting 5x di komunitas', earned: 89, condition: '5x Post' },
      { name: 'Premium Club', icon: '💎', desc: 'upgrade ke Flawless Tier', earned: 342, condition: 'Langganan Flawless' },
    ];
    return `
      <div style="display:flex;flex-wrap:wrap;gap:24px;margin-bottom:24px">
        <div class="stat-card" style="flex:1 1 120px"><p class="stat-title">Total Badge</p><p class="stat-value">6</p></div>
        <div class="stat-card" style="flex:1 1 120px"><p class="stat-title">Badge Diraih Hari Ini</p><p class="stat-value">48</p><div class="stat-trend up">▲ +12%</div></div>
        <div class="stat-card" style="flex:1 1 120px"><p class="stat-title">Rata-rata Streak</p><p class="stat-value">4.2 hari</p></div>
        <div class="stat-card" style="flex:1 1 120px"><p class="stat-title">User dengan Streak 30+</p><p class="stat-value">67</p></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h3 style="font-size:14px;font-weight:800;color:var(--text-primary)">Daftar Badge</h3>
        <button class="btn btn-sm" style="background:var(--primary);color:white">+ Tambah Badge Baru</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px">
        ${badges.map(b => `
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:18px;display:flex;gap:14px;align-items:flex-start">
            <span style="font-size:32px;flex-shrink:0">${b.icon}</span>
            <div style="flex:1;min-width:0">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                <span style="font-size:13px;font-weight:800;color:var(--text-primary)">${b.name}</span>
                <button class="btn btn-sm" style="background:var(--bg-elevated);color:var(--text-muted);padding:2px 10px;font-size:11px">Edit</button>
              </div>
              <p style="font-size:12px;color:var(--text-secondary);margin-bottom:6px">${b.desc}</p>
              <div style="display:flex;justify-content:space-between;font-size:11px">
                <code style="background:var(--bg-elevated);padding:2px 6px;border-radius:4px;color:var(--primary)">${b.condition}</code>
                <span style="color:var(--text-muted)">${b.earned.toLocaleString()} user</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  // ============================================================
  // 7. FEEDBACK & RATING
  // ============================================================
  feedback: () => {
    const feedbacks = [
      { user: 'Anis N.', target: 'Artikel: SPF 30 vs 50', rating: 5, comment: 'Sangat informatif dan mudah dipahami!', time: '17 Apr', status: 'Ditampilkan' },
      { user: 'Siti R.', target: 'Chatbot SkinBot', rating: 4, comment: 'Cepat responnya, tapi kadang jawaban terlalu generik.', time: '16 Apr', status: 'Ditampilkan' },
      { user: 'Anonim', target: 'Produk: CeraVe Moisturizer', rating: 2, comment: 'Produknya fake, beda sama aslinya!', time: '16 Apr', status: 'Perlu Review' },
      { user: 'User3892', target: 'Artikel: Rutinitas Pagi', rating: 5, comment: 'Wajib baca buat pemula!', time: '15 Apr', status: 'Ditampilkan' },
      { user: 'KikiCantik', target: 'Produk: The Ordinary AHA', rating: 1, comment: 'Ini bukan produk asli, jangan beli!', time: '15 Apr', status: 'Perlu Review' },
    ];
    const stars = (n) => '★'.repeat(n) + '☆'.repeat(5-n);
    return `
      <div class="stat-grid" style="margin-bottom:24px">
        <div class="stat-card"><p class="stat-title">Avg Rating Artikel</p><p class="stat-value">4.6 ⭐</p></div>
        <div class="stat-card"><p class="stat-title">Avg Rating Chatbot</p><p class="stat-value">4.3 ⭐</p></div>
        <div class="stat-card"><p class="stat-title">Avg Rating Produk</p><p class="stat-value">4.1 ⭐</p></div>
        <div class="stat-card"><p class="stat-title">Perlu Direview</p><p class="stat-value" style="color:var(--warning)">2</p><div class="stat-trend down">▼ Segera cek</div></div>
      </div>
      <div class="admin-table-wrapper">
        <table class="admin-table">
          <thead><tr><th>User</th><th>Target</th><th>Rating</th><th>Komentar</th><th>Waktu</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${feedbacks.map(f => `<tr>
              <td data-label="User" style="font-weight:700">${f.user}</td>
              <td data-label="Target" style="font-size:12px;color:var(--text-secondary)">${f.target}</td>
              <td data-label="Rating" style="color:var(--warning);font-weight:800;white-space:nowrap">${stars(f.rating)}</td>
              <td data-label="Komentar" style="font-size:12px;color:var(--text-secondary);max-width:240px">${f.comment}</td>
              <td data-label="Waktu" style="font-size:12px;color:var(--text-muted)">${f.time}</td>
              <td data-label="Status"><span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:100px;background:${f.status==='Ditampilkan'?'var(--success-bg)':'var(--warning-bg)'};color:${f.status==='Ditampilkan'?'var(--success)':'var(--warning)'}">${f.status}</span></td>
              <td data-label="Aksi"><div style="display:flex;gap:6px">
                ${f.status==='Perlu Review'?'<button class="btn btn-sm" style="background:var(--success-bg);color:var(--success);white-space:nowrap">Setujui</button>':''}
                <button class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger);white-space:nowrap">Hapus</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  // ============================================================
  // 8. VIRTUAL SHELF & PROGRESS AGREGAT
  // ============================================================
  shelf_analytics: () => {
    const topShelf = [
      { name: 'Somethinc Niacinamide Serum', brand: 'Somethinc', saved: 892, category: 'Serum' },
      { name: 'CeraVe Moisturizing Cream', brand: 'CeraVe', saved: 745, category: 'Moisturizer' },
      { name: 'COSRX Snail Mucin 96%', brand: 'COSRX', saved: 612, category: 'Essence' },
      { name: 'Wardah Acnederm Serum', brand: 'Wardah', saved: 521, category: 'Serum' },
      { name: 'The Ordinary AHA 30%', brand: 'The Ordinary', saved: 498, category: 'Exfoliant' },
    ];
    return `
      <div class="stat-grid" style="margin-bottom:24px">
        <div class="stat-card"><p class="stat-title">Total Item di Shelf</p><p class="stat-value">14,820</p><div class="stat-trend up">▲ +8%</div></div>
        <div class="stat-card"><p class="stat-title">Avg Item per User</p><p class="stat-value">8.7</p></div>
        <div class="stat-card"><p class="stat-title">Rata-rata Progress Rutinitas</p><p class="stat-value">62%</p><div class="stat-trend up">▲ Naik 5%</div></div>
        <div class="stat-card"><p class="stat-title">User Selesaikan Target</p><p class="stat-value">142</p><div class="stat-trend up">▲ Bulan Ini</div></div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:24px">
        <div style="flex:1 1 280px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">🏆 Produk Paling Banyak Disimpan</h3>
          ${topShelf.map((p,i) => `
            <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
              <span style="width:24px;height:24px;border-radius:50%;background:${i===0?'var(--warning)':i===1?'var(--text-muted)':i===2?'#CD7F32':'var(--bg-elevated)'};color:${i<3?'white':'var(--text-muted)'};font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0">${i+1}</span>
              <div style="flex:1;min-width:0">
                <p style="font-size:13px;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</p>
                <p style="font-size:11px;color:var(--text-muted)">${p.brand} · ${p.category}</p>
              </div>
              <span style="font-size:12px;font-weight:800;color:var(--primary);white-space:nowrap">${p.saved.toLocaleString()}x</span>
            </div>
          `).join('')}
        </div>

        <div style="flex:1 1 280px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:16px">📊 Distribusi Progress Rutinitas</h3>
          ${[['100% (Selesai)','142 user','var(--success)'],['75-99%','280 user','var(--primary)'],['50-74%','394 user','var(--info)'],['25-49%','521 user','var(--warning)'],['< 25% (Baru mulai)','312 user','var(--text-muted)']].map(([label,val,color])=>`
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                <span style="color:var(--text-secondary)">${label}</span>
                <span style="font-weight:700;color:var(--text-primary)">${val}</span>
              </div>
              <div style="width:100%;height:8px;background:var(--bg-elevated);border-radius:10px">
                <div style="width:${['8','17','24','31','19'][['100% (Selesai)','75-99%','50-74%','25-49%','< 25% (Baru mulai)'].indexOf(label)]}%;height:100%;background:${color};border-radius:10px"></div>
              </div>
            </div>
          `).join('')}

          <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)">
            <h4 style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:10px">Step Rutinitas Paling Sering Dilewati</h4>
            ${[['Sunscreen (Pagi)','38%'],['Toner','24%'],['Treatment Serum','19%']].map(([s,p])=>`
              <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:12px">
                <span style="color:var(--text-secondary)">❌ ${s}</span>
                <span style="font-weight:700;color:var(--danger)">${p} user skip</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }
};
