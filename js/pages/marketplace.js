window.pages.marketplace = function() {
  return `
  <div class="animate-fade">
    <div class="market-search-bar">
      <div class="market-search-wrap">
        <svg class="market-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input class="market-search-input" placeholder="Cari produk skincare...">
      </div>
      <button class="market-filter-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="18" x2="12" y2="18"/></svg>
      </button>
    </div>

    <div class="community-filter" style="padding-top:10px;padding-bottom:10px">
      <button class="filter-chip active">Semua</button>
      <button class="filter-chip" onclick="fltMkt(this)">Serum</button>
      <button class="filter-chip" onclick="fltMkt(this)">Moisturizer</button>
      <button class="filter-chip" onclick="fltMkt(this)">Sunscreen</button>
      <button class="filter-chip" onclick="fltMkt(this)">Cleanser</button>
      <button class="filter-chip" onclick="fltMkt(this)">Toner</button>
    </div>

    <div style="margin:0 16px 12px;background:var(--primary-light);border:1px solid rgba(108,58,232,0.15);border-radius:var(--radius-lg);padding:14px;display:flex;align-items:center;justify-content:space-between">
      <div>
        <p style="font-size:11px;color:var(--primary);font-weight:700;margin-bottom:3px">AI PICKS UNTUK KULITMU</p>
        <p style="font-size:14px;font-weight:800;color:var(--text-primary)">Rekomendasi Personal</p>
        <p style="font-size:11px;color:var(--text-secondary)">Dipilih berdasarkan hasil scan wajahmu</p>
      </div>
      <div style="width:44px;height:44px;border-radius:var(--radius);background:var(--primary);display:flex;align-items:center;justify-content:center">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="22" height="22"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/><path d="M22 12h-4M6 12H2M12 6V2M12 22v-4"/></svg>
      </div>
    </div>

    <div class="products-grid">${genProducts()}</div>
  </div>`;
};

const mktProducts = [
  { name:'Hydra-Boost Serum', brand:'CeraVe', price:'Rp 185.000', match:96, rating:4.8, reviews:1240, cat:'serum' },
  { name:'UV Guard SPF50+', brand:'Skin:Logic', price:'Rp 120.000', match:94, rating:4.7, reviews:892, cat:'sunscreen' },
  { name:'Cica Repair Cream', brand:'COSRX', price:'Rp 210.000', match:91, rating:4.9, reviews:2100, cat:'moisturizer' },
  { name:'Snail Mucin Toner', brand:'Some By Mi', price:'Rp 145.000', match:87, rating:4.6, reviews:670, cat:'toner' },
  { name:'Gentle Foam Cleanser', brand:'La Roche-Posay', price:'Rp 195.000', match:89, rating:4.8, reviews:1580, cat:'cleanser' },
  { name:'Vitamin C Brightening', brand:'Wardah', price:'Rp 99.000', match:83, rating:4.5, reviews:3200, cat:'serum' },
  { name:'Rose Hip Face Oil', brand:'The Ordinary', price:'Rp 165.000', match:78, rating:4.4, reviews:560, cat:'serum' },
  { name:'Aqua Moisture Gel', brand:'Neutrogena', price:'Rp 135.000', match:85, rating:4.6, reviews:940, cat:'moisturizer' },
];
const productIcons = [
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="44" height="44"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="44" height="44"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="44" height="44"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="44" height="44"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="M9 12h6M9 16h4"/></svg>`,
];

function genProducts() {
  return mktProducts.map((p,i) => `
    <div class="product-card" onclick="showProdDetail(${i})">
      <div class="product-img" style="color:var(--text-muted)">
        ${productIcons[i%4]}
        ${p.match>=90?`<div class="product-match-badge">AI Pick</div>`:''}
      </div>
      <div class="product-info">
        <p class="product-name">${p.name}</p>
        <p class="product-brand">${p.brand}</p>
        <div class="product-rating">
          <svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${p.rating} <span style="color:var(--text-muted);font-weight:400">(${p.reviews.toLocaleString()})</span>
          <span class="product-match" style="margin-left:3px">${p.match}%</span>
        </div>
        <div class="product-bottom">
          <span class="product-price">${p.price}</span>
          <button class="product-add-btn" onclick="addToCart(event,${i})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="13" height="13"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>`).join('');
}

function fltMkt(btn) {
  document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
}
function addToCart(e,i) {
  e.stopPropagation();
  const btn = e.currentTarget;
  btn.style.transform='scale(1.3)';
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="white" width="13" height="13"><polyline points="20 6 9 17 4 12"/></svg>';
  setTimeout(()=>{
    btn.style.transform='';
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="13" height="13"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  },1200);
  showToast(`${mktProducts[i].name} ditambahkan ke keranjang`);
}
function showProdDetail(i) {
  const p = mktProducts[i];
  const ov = document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:300;display:flex;align-items:flex-end';
  ov.innerHTML=`
    <div style="background:var(--bg-card);border-radius:20px 20px 0 0;width:100%;max-height:82vh;overflow-y:auto;border-top:1px solid var(--border)">
      <div style="display:flex;justify-content:center;padding:10px"><div style="width:36px;height:4px;background:var(--border);border-radius:100px"></div></div>
      <div style="padding:0 20px 32px">
        <div style="width:80px;height:80px;border-radius:var(--radius-lg);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;color:var(--text-muted)">
          ${productIcons[i%4]}
        </div>
        <div style="display:flex;align-items:start;justify-content:space-between;margin-bottom:6px">
          <div><h2 style="font-size:18px;font-weight:800;color:var(--text-primary)">${p.name}</h2><p style="font-size:13px;color:var(--text-muted)">${p.brand}</p></div>
          <span class="badge badge-success">${p.match}% Match</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:16px">
          <svg viewBox="0 0 24 24" fill="var(--warning)" width="14" height="14"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span style="font-weight:700;font-size:13px">${p.rating}</span>
          <span style="font-size:12px;color:var(--text-muted)">${p.reviews.toLocaleString()} ulasan</span>
        </div>
        <div style="background:var(--bg-elevated);border-radius:var(--radius);padding:12px;margin-bottom:16px">
          <p style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Mengapa Cocok Untukmu?</p>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.65">Produk ini mengandung bahan-bahan yang sesuai dengan kondisi kulit kombinasimu. Formulanya ringan dan tidak menyumbat pori-pori.</p>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <span style="font-size:22px;font-weight:800;color:var(--primary)">${p.price}</span>
          <span style="font-size:12px;color:var(--success);font-weight:600;display:flex;align-items:center;gap:4px">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13"><polyline points="20 6 9 17 4 12"/></svg>
            Stok tersedia
          </span>
        </div>
        <button class="btn btn-primary btn-block" style="margin-bottom:8px" onclick="this.closest('div[style*=fixed]').remove();showToast('Ditambahkan ke keranjang')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          Tambah ke Keranjang
        </button>
        <button class="btn btn-secondary btn-block" onclick="this.closest('div[style*=fixed]').remove()">Tutup</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
}
