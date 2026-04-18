window.pages.chatbot = function() {
  return `
  <div class="animate-fade" style="display:flex;flex-direction:column;height:100%">
    <div style="padding:12px 16px;background:var(--bg-card);border-bottom:1px solid var(--border)">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="width:40px;height:40px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="20" height="20"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </div>
        <div>
          <p style="font-size:14px;font-weight:700;color:var(--text-primary)">SkinBot AI</p>
          <p style="font-size:11px;color:var(--success);display:flex;align-items:center;gap:4px">
            <span style="width:6px;height:6px;background:var(--success);border-radius:50%;display:inline-block"></span>
            Online · Berbasis data scan-mu
          </p>
        </div>
      </div>
    </div>

    <div class="chatbot-messages" id="chatMessages" style="flex:1;overflow-y:auto">
      <div>
        <div class="chat-bot-label">
          <div class="chat-bot-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
          <span>SkinBot AI</span>
        </div>
        <div class="chat-bubble chat-bubble-bot">
          Hai Siti! Aku sudah baca hasil analisa kulitmu. Kamu punya <strong>kulit kombinasi</strong> dengan kadar hidrasi yang agak rendah.<br><br>
          Ada yang ingin kamu tanyakan soal kondisi kulit atau rekomendasi produk?
        </div>
      </div>
    </div>

    <div class="chat-quick-replies" id="quickReplies">
      <button class="qr-btn" onclick="sendQuickReply(this,'Moisturizer terbaik untuk kulit kombinasi?')">Moisturizer terbaik?</button>
      <button class="qr-btn" onclick="sendQuickReply(this,'Boleh pakai AHA tiap hari?')">AHA tiap hari aman?</button>
      <button class="qr-btn" onclick="sendQuickReply(this,'Cara mengurangi jerawat aktif?')">Cara atasi jerawat</button>
      <button class="qr-btn" onclick="sendQuickReply(this,'Sunscreen apa yang cocok?')">Rekomendasi SPF</button>
    </div>

    <div class="chat-input-bar">
      <input class="chat-input" id="chatInput" placeholder="Tanya tentang kulitmu..." onkeydown="if(event.key==='Enter')sendMessage()">
      <button class="chat-send-btn" onclick="sendMessage()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
    </div>
  </div>`;
};

const botResponses = {
  moisturizer: 'Untuk kulit kombinasi, aku rekomendasikan moisturizer ringan berbasis gel atau water-gel.\n\nPilihan terbaik:\n• **CeraVe Moisturizing Lotion** — ceramide, cocok untuk kombinasi\n• **Neutrogena Hydro Boost** — tekstur gel, tidak clog pores\n• **Cetaphil PRO Derma Control** — khusus berminyak di T-zone\n\nApply tipis di seluruh wajah, lebih banyak di area pipi yang kering.',
  aha: 'AHA sebaiknya tidak dipakai setiap hari karena dapat merusak skin barrier!\n\nRekomendasi frekuensi:\n• **Pemula:** 2x seminggu, malam hari\n• **Intermediate:** 3x seminggu\n• **Advanced:** setiap malam (jika kulit sudah toleran)\n\nSelalu pakai sunscreen keesokan harinya karena AHA membuat kulit sensitif terhadap UV.',
  jerawat: 'Untuk jerawat aktif yang terdeteksi, ini langkah yang aku sarankan:\n\n**Perawatan Lokal:**\n• Benzoyl peroxide 2.5% spot treatment\n• Tea tree oil (diluted 2%)\n• Centella asiatica untuk anti-inflamasi\n\n**Hindari:**\n• Memencet jerawat\n• Produk dengan alkohol tinggi\n• Over-exfoliate\n\nKonsultasi dokter jika tidak membaik dalam 4–6 minggu.',
  sunscreen: 'Berdasarkan kulit kombinasimu, cari sunscreen dengan:\n\n• **Finish:** Matte atau semi-matte\n• **Formula:** Oil-free, non-comedogenic\n• **SPF:** Minimal 30, idealnya 50+\n\nPilihan yang aku rekomendasikan:\n• Biore UV Aqua Rich Watery Essence SPF50\n• Skin:Logic Daily UV Guard SPF50+\n• Innisfree Daily UV Defence SPF50+\n\nRe-apply setiap 2–3 jam saat outdoor.',
  default: 'Pertanyaan bagus! Berdasarkan profil kulitmu, kunci utamanya adalah menjaga konsistensi rutinitas. Kulit kombinasi butuh keseimbangan antara hidrasi dan oil-control.\n\nApakah kamu ingin tahu lebih spesifik? Misalnya urutan pemakaian produk, bahan yang harus dihindari, atau rekomendasi produk tertentu?'
};

function sendMessage() {
  const inp = document.getElementById('chatInput');
  if (!inp || !inp.value.trim()) return;
  const msg = inp.value.trim(); inp.value = '';
  appendUser(msg); setTimeout(() => appendBot(getResp(msg)), 1000);
}
function sendQuickReply(btn, msg) {
  appendUser(msg); btn.style.opacity='0.5'; btn.style.pointerEvents='none';
  setTimeout(() => appendBot(getResp(msg)), 1200);
}
function appendUser(msg) {
  const c = document.getElementById('chatMessages');
  if (!c) return;
  const d = document.createElement('div');
  d.style.display='flex'; d.style.justifyContent='flex-end';
  d.innerHTML = `<div class="chat-bubble chat-bubble-user">${msg}</div>`;
  c.appendChild(d); c.scrollTop = c.scrollHeight;
}
function appendBot(msg) {
  const c = document.getElementById('chatMessages');
  if (!c) return;
  const typing = document.createElement('div');
  typing.innerHTML = `
    <div class="chat-bot-label"><div class="chat-bot-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><span>SkinBot AI</span></div>
    <div class="chat-bubble chat-bubble-bot" style="display:flex;gap:5px;align-items:center">
      <span style="width:7px;height:7px;border-radius:50%;background:var(--primary);animation:pulse 0.8s 0s infinite"></span>
      <span style="width:7px;height:7px;border-radius:50%;background:var(--primary);animation:pulse 0.8s 0.15s infinite"></span>
      <span style="width:7px;height:7px;border-radius:50%;background:var(--primary);animation:pulse 0.8s 0.3s infinite"></span>
    </div>`;
  c.appendChild(typing); c.scrollTop = c.scrollHeight;
  setTimeout(() => {
    typing.remove();
    const d = document.createElement('div');
    d.innerHTML = `
      <div class="chat-bot-label"><div class="chat-bot-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><span>SkinBot AI</span></div>
      <div class="chat-bubble chat-bubble-bot" style="white-space:pre-line">${msg.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</div>`;
    c.appendChild(d); c.scrollTop = c.scrollHeight;
  }, 1500);
}
function getResp(msg) {
  const l = msg.toLowerCase();
  if (l.includes('moisturizer')||l.includes('pelembab')) return botResponses.moisturizer;
  if (l.includes('aha')||l.includes('exfoliat')) return botResponses.aha;
  if (l.includes('jerawat')||l.includes('acne')) return botResponses.jerawat;
  if (l.includes('sunscreen')||l.includes('spf')||l.includes('uv')) return botResponses.sunscreen;
  return botResponses.default;
}
