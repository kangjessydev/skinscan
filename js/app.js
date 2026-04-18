// =============================================
// APP ROUTER & CONTROLLER
// =============================================

// Track current page
let currentPage = 'home';

// Gamification System
let globalCoins = 150;
function updateCoins(amount) {
  globalCoins += amount;
  const t = document.getElementById('coinBalanceText');
  if (t) t.textContent = globalCoins;
}

// Theme System
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
  showToast(`Berhasil mengubah ke Mode ${newTheme === 'dark' ? 'Gelap' : 'Terang'} ✨`);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  if (theme === 'dark') {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  } else {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>';
  }
}

// Call init on load
initTheme();

window.requestCoinScan = function(callback) {
  if (globalCoins >= 10) {
    showModal({
      title: 'Scan dengan AI',
      message: 'Gunakan 10 Koin untuk menganalisa gambar?',
      type: 'confirm',
      confirmText: 'Scan Sekarang',
      onConfirm: () => {
        updateCoins(-10);
        showToast('10 Koin berhasil digunakan! 🪙');
        if (callback) callback();
      }
    });
  } else {
    showModal({
      title: 'Koin Tidak Cukup',
      message: 'Selesaikan Jurnal Skincare untuk mendapatkan lebih banyak koin.',
      type: 'alert',
      confirmText: 'Oke, Mengerti'
    });
  }
}

// CUSTOM MODAL
function showModal({ title, message, type='alert', confirmText='OK', cancelText='Batal', onConfirm }) {
  const overlay = document.createElement('div');
  overlay.className = 'adaptive-overlay';
  
  const modal = document.createElement('div');
  modal.className = 'adaptive-content modal-sm';

  modal.innerHTML = `
    <h3 style="font-size: 18px; font-weight: 800; color: var(--text-primary); margin-bottom: 8px;">${title}</h3>
    <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 24px;">${message}</p>
    <div style="display: flex; gap: 10px; flex-direction: column;">
      <button id="modalConfirm" class="btn btn-primary btn-block" style="padding: 12px; font-weight: 700; border-radius: 100px;">${confirmText}</button>
      ${type === 'confirm' ? `<button id="modalCancel" style="background: none; border: none; color: var(--text-muted); font-size: 13px; font-weight: 600; padding: 8px; cursor: pointer;">${cancelText}</button>` : ''}
    </div>
  `;

  overlay.appendChild(modal);
  const shell = document.querySelector('.app-shell');
  if (shell) shell.appendChild(overlay); else document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.classList.add('open');
  });

  const close = () => {
    overlay.classList.remove('open');
    setTimeout(() => overlay.remove(), 350);
  };

  modal.querySelector('#modalConfirm').addEventListener('click', () => { close(); if (onConfirm) onConfirm(); });
  if (type === 'confirm') modal.querySelector('#modalCancel').addEventListener('click', close);
}


// Nav items that use the bottom nav
const navMap = {
  'home':       'nav-home',
  'community':  'nav-community',
  'scan-face':  'nav-scan',
  'scan-ingredients': 'nav-scan',
  'scan-makeup':'nav-scan',
  'marketplace':'nav-market',
  'profile':    'nav-profile',
};

// Pages that DON'T have a top bar (managed by the page itself)
const noTopBar = ['scan-face', 'scan-ingredients', 'scan-makeup', 'chatbot'];

// Page titles for top bar
const pageTitles = {
  'scan-ingredients': 'Scan Ingredients',
  'scan-makeup':     'Scan Makeup',
  'chatbot':         'SkinBot AI',
  'daily-tips':      'Daily Tips',
  'dashboard':       'Dashboard Skor',
  'cart':            'Keranjang',
  'diary':           'Jurnal Skincare',
  'shelf':           'Rak Virtual',
  'progress':        'Progres Kulit',
  'premium':         'SkinScan Premium',
  'history':         'Riwayat Transaksi'
};

// Navigate to a page
function navigate(page) {
  currentPage = page;
  const content = document.getElementById('pageContent');
  const topBar  = document.getElementById('topBar');
  const topBarLeft = document.getElementById('topBarLeft');

  if (!content) return;

  // Update bottom nav active state
  Object.entries(navMap).forEach(([p, id]) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active', p === page);
  });

  // Update desktop sidebar nav active state
  document.querySelectorAll('.sidebar-item').forEach(el => {
    el.classList.remove('active');
    if (el.getAttribute('onclick') === `navigate('${page}')`) {
      el.classList.add('active');
    }
  });

  // Handle top bar visibility/content
  const isNoBar = noTopBar.includes(page);
  if (topBar) {
    topBar.style.display = isNoBar ? 'none' : 'flex';
  }

  // Handle bottom nav visibility and padding gap
  const bottomNav = document.querySelector('.bottom-nav');
  if (['scan-face', 'scan-makeup', 'scan-ingredients'].includes(page)) {
    if (bottomNav) bottomNav.style.transform = 'translateY(100%)';
    content.style.paddingBottom = '0px';
  } else {
    if (bottomNav) bottomNav.style.transform = 'translateY(0)';
    content.style.paddingBottom = 'calc(var(--bottom-nav-h) + 12px)';
  }

  // Set top bar content
  if (!isNoBar && topBarLeft) {
    if (page === 'home') {
      topBarLeft.innerHTML = `
        <div class="app-greeting">
          <div class="greeting-avatar">SR</div>
          <div>
            <p class="greeting-name">Siti Rahayu</p>
            <p class="greeting-sub">Selamat datang</p>
          </div>
        </div>`;
    } else {
      const title = pageTitles[page] || capitalizeFirst(page.replace('-', ' '));
      topBarLeft.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px">
          <button onclick="navigate('home')" style="background:none;border:none;cursor:pointer;color:var(--text-secondary);display:flex;align-items:center;padding:4px">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <span class="top-bar-title">${title}</span>
        </div>`;
    }
  }

  // Render page
  content.style.opacity = '0';
  content.style.transform = 'translateY(8px)';

  setTimeout(() => {
    if (window.pages && window.pages[page]) {
      content.innerHTML = window.pages[page]();
    } else if (page === 'cart') {
      content.innerHTML = renderCart();
    } else {
      content.innerHTML = `<div style="padding:40px 20px;text-align:center">
        <div style="width:64px;height:64px;border-radius:16px;background:var(--bg-elevated);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;color:var(--text-muted)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
        <p style="font-size:18px;font-weight:700">Coming Soon</p>
        <p style="font-size:14px;color:var(--text-muted);margin-top:8px">Halaman ini sedang dikembangkan</p>
      </div>`;
    }

    content.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    content.style.opacity = '1';
    content.style.transform = 'translateY(0)';

    // Scroll to top
    content.scrollTop = 0;
  }, 80);
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Cart page
function renderCart() {
  return `
  <div class="animate-fade" style="padding:20px">
    <div style="text-align:center;padding:40px 0">
      <div style="width:80px;height:80px;border-radius:24px;background:var(--primary-light);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;color:var(--primary)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="40" height="40"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div>
      <p style="font-size:18px;font-weight:700">Keranjang Kosong</p>
      <p style="font-size:14px;color:var(--text-muted);margin-top:8px;margin-bottom:24px">Tambahkan produk rekomendasi AI-mu!</p>
      <button class="btn btn-gradient" onclick="navigate('marketplace')">Jelajahi Marketplace</button>
    </div>
  </div>`;
}

// INFO CIRCLE TOGGLE
window.toggleInfoCircle = function(cardId, titleId, bodyId, btn) {
  const card = document.getElementById(cardId);
  const title = document.getElementById(titleId);
  const body = document.getElementById(bodyId);
  
  const isOpen = card.style.width === '240px';
  
  if (!isOpen) {
    card.style.width = '240px';
    card.style.height = 'auto';
    card.style.borderRadius = '24px';
    setTimeout(() => {
      title.style.opacity = '1';
      body.style.opacity = '1';
      body.style.pointerEvents = 'auto';
    }, 100);
  } else {
    title.style.opacity = '0';
    body.style.opacity = '0';
    body.style.pointerEvents = 'none';
    setTimeout(() => {
      card.style.width = '40px';
      card.style.height = '40px';
      card.style.borderRadius = '22px';
    }, 50);
  }
}

// Toast notification
function showToast(msg) {
  const existing = document.getElementById('appToast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'appToast';
  toast.style.cssText = `
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: var(--bg-card); border: 1px solid var(--border);
    color: var(--text-primary); padding: 12px 20px; border-radius: 100px;
    font-size: 13px; font-weight: 600; z-index: 500;
    white-space: nowrap; max-width: 90vw;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    animation: fadeIn 0.3s ease;
  `;
  toast.textContent = msg;
  const shell = document.querySelector('.app-shell');
  if (shell) shell.appendChild(toast); else document.body.appendChild(toast);
  setTimeout(() => toast?.remove(), 3000);
}

// Notification panel
function showNotifPanel() {
  document.getElementById('notifOverlay').classList.add('open');
  document.getElementById('notifPanel').classList.add('open');
}
function hideNotifPanel() {
  document.getElementById('notifOverlay').classList.remove('open');
  document.getElementById('notifPanel').classList.remove('open');
}

// Scan ingredients upload zone style (add in app css)
const extraStyle = document.createElement('style');
extraStyle.textContent = `
  .ingredients-upload-zone {
    border: 2px dashed rgba(134,190,234,0.4);
    border-radius: 20px;
    padding: 40px 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s ease;
    background: rgba(134,190,234,0.04);
  }
  .ingredients-upload-zone:hover {
    border-color: var(--primary);
    background: rgba(134,190,234,0.08);
  }
  .upload-icon { font-size: 48px; margin-bottom: 12px; }
  .upload-title { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
  .upload-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.6; }
`;
document.head.appendChild(extraStyle);

// Initialize — load home page
navigate('home');

// SCAN OPTIONS ACTION SHEET
window.openScanOptions = function() {
  const overlay = document.createElement('div');
  overlay.id = 'scanOptionsOverlay';
  overlay.className = 'adaptive-overlay';
  
  const sheet = document.createElement('div');
  sheet.className = 'adaptive-content';
  sheet.style.paddingBottom = '48px';

  sheet.innerHTML = `
    <div style="width:40px;height:4px;background:rgba(255,255,255,0.2);border-radius:10px;margin:0 auto 20px"></div>
    <h3 style="font-size:18px;font-weight:800;color:var(--text-primary);margin-bottom:4px">Pilih Mode Scan AI</h3>
    <p style="font-size:13px;color:var(--text-muted);margin-bottom:24px">Temukan analisis super-akurat dengan SkinScan</p>
    
    <div style="display:flex;flex-direction:column;gap:12px;text-align:left">
      <button onclick="navigate('scan-face');window.closeScanOptions()" style="display:flex;align-items:center;gap:16px;background:var(--bg-elevated);border:1px solid var(--border);border-radius:20px;padding:16px;cursor:pointer;transition:all 0.2s">
        <div style="background:var(--primary-light);color:var(--primary);width:50px;height:50px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="26" height="26"><path d="M4 7V5a2 2 0 0 1 2-2h2"/><path d="M16 3h2a2 2 0 0 1 2 2v2"/><path d="M20 17v2a2 2 0 0 1-2 2h-2"/><path d="M8 21H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>
        </div>
        <div>
          <p style="font-size:15px;font-weight:800;color:var(--text-primary);margin-bottom:2px">Skincare AI Wajah</p>
          <p style="font-size:12px;color:var(--text-secondary)">Deteksi jerawat, tekstur, hidrasi</p>
        </div>
      </button>

      <button onclick="navigate('scan-makeup');window.closeScanOptions()" style="display:flex;align-items:center;gap:16px;background:var(--bg-elevated);border:1px solid var(--border);border-radius:20px;padding:16px;cursor:pointer;transition:all 0.2s">
        <div style="background:rgba(236,72,153,0.1);color:#ec4899;width:50px;height:50px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <svg viewBox="0 0 24 24" fill="none" class="sb-icon" stroke="currentColor" stroke-width="2" width="26" height="26"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12 2.1 7.1"/><path d="M12 12l9.9 4.9"/></svg>
        </div>
        <div>
          <p style="font-size:15px;font-weight:800;color:var(--text-primary);margin-bottom:2px">Makeup & Fitur Wajah</p>
          <p style="font-size:12px;color:var(--text-secondary)">Temukan style & tutorial terbaikmu</p>
        </div>
      </button>

      <button onclick="navigate('scan-ingredients');window.closeScanOptions()" style="display:flex;align-items:center;gap:16px;background:var(--bg-elevated);border:1px solid var(--border);border-radius:20px;padding:16px;cursor:pointer;transition:all 0.2s">
        <div style="background:var(--success-bg);color:var(--success);width:50px;height:50px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <svg viewBox="0 0 24 24" fill="none" class="sb-icon" stroke="currentColor" stroke-width="2" width="26" height="26"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        </div>
        <div>
          <p style="font-size:15px;font-weight:800;color:var(--text-primary);margin-bottom:2px">Bahan Produk</p>
          <p style="font-size:12px;color:var(--text-secondary)">Cek bahaya/aman ingredients label</p>
        </div>
      </button>
    </div>
  `;

  overlay.appendChild(sheet);
  
  // Close on tap outside
  overlay.onclick = (e) => {
    if (e.target === overlay) {
      window.closeScanOptions();
    }
  };

  const shell = document.querySelector('.app-shell');
  if (shell) shell.appendChild(overlay); else document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.classList.add('open');
  });
};

window.closeScanOptions = function() {
  const overlay = document.getElementById('scanOptionsOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    setTimeout(() => overlay.remove(), 350);
  }
};
