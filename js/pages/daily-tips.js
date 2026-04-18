window.pages['daily-tips'] = function() {
  return `
  <div class="animate-fade">
    <div class="tips-banner">
      <p class="tips-weather">Jakarta · Rabu, 16 April 2025</p>
      <p class="tips-banner-title">Hari Ini: Panas &amp; Lembab</p>
      <p class="tips-banner-desc">UV Index: Tinggi (8) · Kelembaban: 78% · Suhu: 34°C</p>
      <div class="tips-banner-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
      </div>
    </div>

    <div style="margin:0 16px 12px;background:var(--danger-bg);border:1px solid rgba(239,68,68,0.2);border-radius:var(--radius-lg);padding:12px;display:flex;align-items:center;gap:12px">
      <div style="width:36px;height:36px;border-radius:var(--radius-sm);background:rgba(239,68,68,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--danger)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </div>
      <div>
        <p style="font-size:12px;font-weight:700;color:var(--danger)">Peringatan UV Tinggi</p>
        <p style="font-size:11px;color:var(--text-secondary);line-height:1.5">Gunakan SPF 50+ dan hindari paparan matahari langsung antara 10.00–14.00 WIB.</p>
      </div>
    </div>

    <p style="font-size:14px;font-weight:700;margin:0 16px 10px;color:var(--text-primary)">Tips Hari Ini</p>
    <div class="tips-list">
      ${genDailyTips()}
    </div>
    <div style="height:12px"></div>
  </div>`;
};

const tipsData = [
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`,
    bg:'#FEF3C7', color:'#F59E0B',
    title:'Sunscreen Wajib Pagi Ini', cat:'Perlindungan UV', tag:'Hari Ini',
    body:'Dengan UV Index 8 (Tinggi), kamu wajib mengaplikasikan sunscreen minimal SPF 50+. Apply 15 menit sebelum keluar dan re-apply setiap 2 jam. Ini adalah langkah terpenting dalam anti-aging.' },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/></svg>`,
    bg:'#EFF6FF', color:'#3B82F6',
    title:'Perbanyak Hidrasi Kulit', cat:'Kelembaban', tag:'Rehidrasi',
    body:'Cuaca panas membuat kulit kehilangan kelembaban lebih cepat. Gunakan toner hydrating atau essence sebelum moisturizer. Kandungan hyaluronic acid sangat membantu hari ini.' },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    bg:'#F3EFFF', color:'#6C3AE8',
    title:'Double Cleansing Malam Ini', cat:'Pembersihan', tag:'Malam',
    body:'Setelah seharian terpapar polusi, double cleansing sangat penting. Mulai dengan cleansing oil untuk angkat sunscreen, lalu lanjut dengan foam cleanser berbasis air.' },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
    bg:'#ECFDF5', color:'#10B981',
    title:'Hindari Hot Shower', cat:'Rutinitas', tag:'Tips',
    body:'Air panas dapat merusak lipid barrier kulit. Mandi dengan air suhu ruangan untuk menjaga skin barrier tetap sehat, terutama untuk kulit kombinasimu.' },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M3 3h18v18H3z" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
    bg:'#FEF2F2', color:'#EF4444',
    title:'Konsumsi Antioksidan', cat:'Nutrisi', tag:'Nutrisi',
    body:'Di hari dengan UV tinggi, radikal bebas meningkat. Konsumsi makanan kaya antioksidan seperti blueberry, tomat, dan sayuran hijau untuk mendukung kesehatan kulit.' },
  { icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    bg:'#F0F9FF', color:'#0EA5E9',
    title:'Tidur 7-8 Jam', cat:'Recovery', tag:'Regenerasi',
    body:'Kulit beregenerasi paling aktif saat tidur antara 23.00–02.00. Pastikan tidur cukup agar skin cell turnover berjalan optimal. Kurang tidur meningkatkan kortisol yang memperburuk jerawat.' },
];

function genDailyTips() {
  return tipsData.map(t => `
    <div class="tip-full-card">
      <div class="tip-card-header">
        <div class="tip-card-icon-box" style="background:${t.bg};color:${t.color}">${t.icon}</div>
        <div class="tip-card-info">
          <p class="tip-card-title">${t.title}</p>
          <p class="tip-card-cat">${t.cat}</p>
        </div>
        <span class="tip-card-tag" style="background:${t.bg};color:${t.color}">${t.tag}</span>
      </div>
      <div class="tip-card-body">${t.body}</div>
    </div>`).join('');
}
