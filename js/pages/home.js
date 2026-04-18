window.pages = window.pages || {};

// ============ ICON HELPERS ============
const ic = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  scan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/><path d="M22 12h-4M6 12H2M12 6V2M12 22v-4"/></svg>`,
  ingredients: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="M9 12h6M9 16h4"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  product: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  trend: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
};

window.pages.home = function() {
  const hour = new Date().getHours();
  let timeGreeting = "Selamat Malam";
  let timeTipLabel = "Rutinitas Malam (PM)";
  let timeTipDesc = "Saatnya double cleansing dan pakai pelembab agar kulit istirahat!";
  let tipIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  if (hour >= 5 && hour < 11) {
    timeGreeting = "Selamat Pagi";
    timeTipLabel = "Peringatan Pagi🌅";
    timeTipDesc = "UV Index diprediksi 8/10 hari ini! Wajib pakai Sunscreen SPF 50+.";
    tipIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>';
  } else if (hour >= 11 && hour < 15) {
    timeGreeting = "Selamat Siang";
    timeTipLabel = "Waktu Re-apply!☀️";
    timeTipDesc = "Sudah 3 jam sejak pagi, yuk re-apply sunscreen kamu sekarang.";
    tipIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>';
  } else if (hour >= 15 && hour < 18) {
    timeGreeting = "Selamat Sore";
  }

  // Update top bar greeting since it's hardcoded in app.js or updated dynamically
  setTimeout(() => {
    const greetingSub = document.querySelector('.greeting-sub');
    if(greetingSub) greetingSub.textContent = timeGreeting;
  }, 50);

  return `
  <div class="animate-fade">
    <div class="home-hero">
      <p class="home-hero-sub">Asisten Pribadimu: Aktif 🟢</p>
      <h2 class="home-hero-title">Hai, Siti! ${timeGreeting} 👋<br>Yuk cek kondisi kulitmu</h2>
    </div>

    <div class="skin-score-card">
      <div class="score-circle">
        <span class="score-number">74</span>
      </div>
      <div class="score-info">
        <p class="score-label">Skor Kesehatan Kulit</p>
        <p class="score-date">Naik +5 dari minggu lalu</p>
        <div class="score-progress">
          <div class="score-progress-bar" style="width:74%"></div>
        </div>
      </div>
    </div>

    <div class="quick-actions stagger animate-up">
      <div class="quick-action" onclick="navigate('diary')">
        <div class="qa-icon" style="background:#F0EBFF">
          <svg viewBox="0 0 24 24" fill="none" stroke="#6C3AE8" stroke-width="2" width="20" height="20"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        </div>
        <span class="qa-label">Jurnalku</span>
      </div>
      <div class="quick-action" onclick="navigate('shelf')">
        <div class="qa-icon" style="background:#E0F7FA">
          <svg viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" stroke-width="2" width="20" height="20"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path></svg>
        </div>
        <span class="qa-label">Rak Virtual</span>
      </div>
      <div class="quick-action" onclick="openScanOptions()">
        <div class="qa-icon" style="background:#FEF3C7;color:#F59E0B">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><path d="M4 7V5a2 2 0 0 1 2-2h2"/><path d="M16 3h2a2 2 0 0 1 2 2v2"/><path d="M20 17v2a2 2 0 0 1-2 2h-2"/><path d="M8 21H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="2"/></svg>
        </div>
        <span class="qa-label">Menu Scan AI</span>
      </div>
      <div class="quick-action" onclick="navigate('progress')">
        <div class="qa-icon" style="background:#DCFCE7">
          <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" width="20" height="20"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
        </div>
        <span class="qa-label">Progres Kulit</span>
      </div>
    </div>

    <div class="page-section animate-up" style="animation-delay:0.1s">
      <div class="section-header">
        <span class="section-title">Reminder Asisten AI</span>
        <a class="section-link" onclick="navigate('daily-tips')">Lihat semua</a>
      </div>
      <div class="tip-card-inline" onclick="navigate('daily-tips')">
        <div class="tip-icon-box">
          ${tipIcon}
        </div>
        <div>
          <p class="tip-title-sm">${timeTipLabel}</p>
          <p class="tip-desc-sm">${timeTipDesc}</p>
        </div>
      </div>
    </div>

    <div class="animate-up" style="animation-delay:0.12s">
      <div class="page-section">
        <div class="section-header">
          <span class="section-title">Rekomendasi Untukmu</span>
          <a class="section-link" onclick="navigate('marketplace')">Lihat semua</a>
        </div>
      </div>
      <div class="products-scroll">${homeProducts()}</div>
    </div>

    <div class="page-section mt-20 animate-up" style="animation-delay:0.15s">
      <div class="section-header">
        <span class="section-title">Dari Komunitas</span>
        <a class="section-link" onclick="navigate('community')">Lihat semua</a>
      </div>
      <div class="community-preview">
        <div class="community-card-sm" onclick="navigate('community')">
          <div class="community-top">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:white;flex-shrink:0">AN</div>
            <div class="community-user">
              <p class="community-username">Anis Nurhidayah</p>
              <p class="community-time">2 jam lalu</p>
            </div>
            <span class="badge badge-primary">Review</span>
          </div>
          <p class="community-text">Udah 2 minggu pakai Hydra-Boost Serum dari rekomendasi SkinScan, kulit rasanya lebih lembab! Jerawat juga berkurang.</p>
          <div class="community-actions">
            <button class="community-action">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              48
            </button>
            <button class="community-action">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              12
            </button>
          </div>
        </div>
      </div>
    </div>
    <div style="height:12px"></div>
  </div>`;
};

function homeProducts() {
  const ps = [
    { name:'Hydra-Boost Serum', brand:'CeraVe', price:'Rp 185.000', match:'96%' },
    { name:'Daily UV Guard SPF50', brand:'Skin:Logic', price:'Rp 120.000', match:'94%' },
    { name:'Cica Repair Cream', brand:'COSRX', price:'Rp 210.000', match:'91%' },
    { name:'Toner Essence', brand:'Some By Mi', price:'Rp 145.000', match:'87%' },
  ];
  return ps.map(p => `
    <div class="product-card-sm" onclick="navigate('marketplace')">
      <div class="product-img-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="40" height="40"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </div>
      <div class="product-info-sm">
        <p class="product-name-sm">${p.name}</p>
        <p class="product-brand-sm">${p.brand}</p>
        <p class="product-price-sm">${p.price} <span class="product-match">${p.match}</span></p>
      </div>
    </div>`).join('');
}
