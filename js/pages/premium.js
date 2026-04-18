window.pages = window.pages || {};
window.pages.premium = function() {
  return `
  <div class="animate-fade">
    <div style="background:linear-gradient(135deg, var(--bg) 0%, var(--primary-light) 100%);padding:40px 20px 30px;text-align:center;border-bottom:1px solid var(--border)">
      <div style="width:56px;height:56px;margin:0 auto 16px;background:var(--primary);border-radius:16px;display:flex;align-items:center;justify-content:center;color:white;box-shadow:var(--shadow-md);transform:rotate(-10deg)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      </div>
      <h2 style="font-size:22px;font-weight:800;color:var(--text-primary);margin-bottom:8px">SkinScan Premium</h2>
      <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;max-width:300px;margin:0 auto">Buka semua fitur rahasia asisten AI dan wujudkan kulit impianmu lebih cepat. Mulai dari Rp 29.000/bulan.</p>
    </div>

    <div class="page-section" style="padding-top:20px">
      <!-- TIER 1: GLOW -->
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-xl);padding:24px;margin-bottom:16px;box-shadow:var(--shadow-xs);position:relative;overflow:hidden">
        <h3 style="font-size:18px;font-weight:800;color:var(--text-primary);margin-bottom:4px">SkinScan Glow</h3>
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:16px">Cocok untuk pemula yang rutin butuh opini AI tiap minggu.</p>
        <p style="font-size:24px;font-weight:800;color:var(--primary);margin-bottom:16px">Rp 29k <span style="font-size:12px;font-weight:500;color:var(--text-muted)">/ bulan</span></p>
        
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-secondary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> 15x Scan Wajah AI / Bulan
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-secondary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> 30x Scan Ingredients Product
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted);opacity:0.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> <s>Akses Bebas Chatbot (SkinBot)</s>
          </div>
        </div>
        <button class="btn btn-outline btn-block" style="border-radius:100px" onclick="showToast('Paket Glow berhasil dipilih!')">Pilih Glow</button>
      </div>

      <!-- TIER 2: FLAWLESS -->
      <div style="background:var(--primary-dark);color:white;border-radius:var(--radius-xl);padding:24px;margin-bottom:24px;box-shadow:var(--shadow-lg);position:relative;overflow:hidden">
        <div style="position:absolute;top:-40px;right:-40px;width:120px;height:120px;background:rgba(255,255,255,0.1);border-radius:50%;filter:blur(20px)"></div>
        <div style="display:inline-block;background:#FFD700;color:#6B4200;font-size:10px;font-weight:800;padding:2px 8px;border-radius:100px;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px">Paling Laris</div>
        <h3 style="font-size:18px;font-weight:800;margin-bottom:4px">SkinScan Flawless</h3>
        <p style="font-size:12px;color:rgba(255,255,255,0.8);margin-bottom:16px">Analisa AI harian 24/7 dan panduan lengkap bak dokter pribadi.</p>
        <p style="font-size:24px;font-weight:800;margin-bottom:16px">Rp 79k <span style="font-size:12px;font-weight:500;color:rgba(255,255,255,0.6)">/ bulan</span></p>
        
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:white">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> <b>Unlimited</b> Scan Wajah AI & Produk
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:white">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> Akses 24/7 <b>Tanya SkinBot AI</b>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:white">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> Peringatan alergi kosmetik
          </div>
        </div>
        <button class="btn btn-block" style="background:white;color:var(--primary-dark);border-radius:100px;font-weight:800" onclick="showModal({title:'Selamat!', message:'Kamu berlangganan SkinScan Flawless. Semua kunci AI terbuka!', confirmText:'Mulai Glowing'})">Jadi Flawless</button>
      </div>

      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
        <div style="height:1px;background:var(--border);flex:1"></div>
        <p style="font-size:12px;color:var(--text-muted);font-weight:600">ATAU TOP UP KOIN</p>
        <div style="height:1px;background:var(--border);flex:1"></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:40px">
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px;text-align:center;cursor:pointer" onclick="buyCoins(100, 15000)">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2" width="24" height="24" style="margin:0 auto 8px"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
          <p style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:2px">100 Koin</p>
          <p style="font-size:12px;color:var(--text-secondary)">Rp 15.000</p>
        </div>
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px;text-align:center;cursor:pointer" onclick="buyCoins(300, 40000)">
          <div style="position:absolute;margin-top:-26px;margin-left:46px;background:var(--danger);color:white;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;transform:rotate(10deg)">HEMAT!</div>
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2" width="24" height="24" style="margin:0 auto 8px"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
          <p style="font-size:14px;font-weight:800;color:var(--text-primary);margin-bottom:2px">300 Koin</p>
          <p style="font-size:12px;color:var(--text-secondary)">Rp 40.000</p>
        </div>
      </div>
    </div>
  </div>`;
};

window.buyCoins = function(amount, cost) {
  showModal({
    title: 'Top Up Koin',
    message: `Bayar Rp ${cost.toLocaleString('id-ID')} untuk mendapatkan ${amount} Koin?`,
    type: 'confirm',
    confirmText: 'Beli Sekarang',
    onConfirm: () => {
      updateCoins(amount);
      confettiEffect();
      showToast(`Berhasil membeli ${amount} Koin!`);
    }
  });
};

function confettiEffect() {
  // A simple visual flourish when buying coins
  const colors = ['var(--primary)', 'var(--secondary)', 'var(--warning)', 'var(--success)'];
  for(let i=0; i<30; i++) {
    const flake = document.createElement('div');
    flake.style.position = 'fixed';
    flake.style.width = Math.random() * 8 + 4 + 'px';
    flake.style.height = flake.style.width;
    flake.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    flake.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    flake.style.left = Math.random() * window.innerWidth + 'px';
    flake.style.top = '-20px';
    flake.style.zIndex = 9999;
    flake.style.pointerEvents = 'none';
    document.body.appendChild(flake);

    const destY = window.innerHeight + 20;
    const destX = (Math.random() - 0.5) * 200;
    const duration = Math.random() * 1.5 + 1;

    flake.animate([
      { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate3d(${destX}px, ${destY}px, 0) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
    });

    setTimeout(() => flake.remove(), duration * 1000);
  }
}
