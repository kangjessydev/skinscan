window.pages.community = function() {
  return `
  <div class="animate-fade">
    <div class="community-filter">
      <button class="filter-chip active" onclick="fltComm(this)">Trending</button>
      <button class="filter-chip" onclick="fltComm(this)">Review</button>
      <button class="filter-chip" onclick="fltComm(this)">Tips</button>
      <button class="filter-chip" onclick="fltComm(this)">Diskusi</button>
      <button class="filter-chip" onclick="fltComm(this)">Hasil Nyata</button>
    </div>

    <div class="create-post-bar">
      <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:white;flex-shrink:0">SR</div>
      <div class="create-post-input" onclick="showCreatePost()">Bagikan pengalaman kulitmu...</div>
      <button style="width:36px;height:36px;border-radius:var(--radius);background:var(--primary);display:flex;align-items:center;justify-content:center;border:none;cursor:pointer" onclick="showCreatePost()">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" width="16" height="16"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </button>
    </div>

    <div id="postsFeed">${genPosts()}</div>
  </div>`;
};

const postsData = [
  { initials:'AN', name:'Anis Nurhidayah', tag:'Review', time:'2 jam lalu',
    text:'Udah 2 minggu pakai Hydra-Boost Serum dari rekomendasi SkinScan, kulit rasanya lebih lembab dan plumpy! Jerawat juga berkurang drastis. Highly recommended buat yang kulit kombinasi!',
    hasImg:false, likes:48, comments:12, shares:5, liked:false },
  { initials:'RM', name:'Rizky Maharani', tag:'Tips', time:'4 jam lalu',
    text:'Tip dari dermatologis: Jangan pakai Vitamin C dan Niacinamide bersamaan! Tunggu 15–20 menit di antara keduanya. Kulit aku jadi tidak iritasi lagi setelah tahu ini!',
    hasImg:false, likes:127, comments:34, shares:89, liked:true },
  { initials:'DS', name:'Dita Salsabila', tag:'Hasil Nyata', time:'1 hari lalu',
    text:'Before & after 1 bulan rutin pakai rutinitas dari rekomendasi SkinScan. Kulit lebih cerah, pori-pori mengecil, dan tidak ada jerawat baru! Thank you SkinScan!',
    hasImg:true, likes:312, comments:67, shares:145, liked:false },
  { initials:'FP', name:'Farah Permata', tag:'Diskusi', time:'1 hari lalu',
    text:'Guys, kalian pakai sunscreen indoor juga tidak? Aku baca bahwa blue light dari layar HP juga bisa bikin hiperpigmentasi... Ada yang pernah research soal ini?',
    hasImg:false, likes:56, comments:43, shares:12, liked:false },
];

const gradients = [
  'var(--primary)','#0EA5E9','#F59E0B','#10B981'
];

function genPosts() {
  return postsData.map((p,i) => `
    <div class="post-card" id="post-${i}">
      <div class="post-header">
        <div style="width:38px;height:38px;border-radius:50%;background:${gradients[i%4]};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:white;flex-shrink:0">${p.initials}</div>
        <div class="post-user">
          <p class="post-username">${p.name}</p>
          <p class="post-meta">${p.time}</p>
        </div>
        <span class="post-tag">${p.tag}</span>
      </div>
      <div class="post-body">
        ${p.hasImg ? `<div class="post-img"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>` : ''}
        ${p.text}
      </div>
      <div class="post-actions">
        <button class="post-action-btn ${p.liked?'liked':''}" id="like-${i}" onclick="toggleLike(${i})">
          <svg viewBox="0 0 24 24" fill="${p.liked?'currentColor':'none'}" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span id="likeCount-${i}">${p.likes}</span>
        </button>
        <button class="post-action-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          ${p.comments}
        </button>
        <div class="post-action-spacer"></div>
        <button class="post-action-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          ${p.shares}
        </button>
      </div>
    </div>`).join('');
}

function fltComm(btn) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}
function toggleLike(i) {
  postsData[i].liked = !postsData[i].liked;
  postsData[i].likes += postsData[i].liked ? 1 : -1;
  const btn = document.getElementById('like-'+i);
  const cnt = document.getElementById('likeCount-'+i);
  if (!btn||!cnt) return;
  btn.classList.toggle('liked', postsData[i].liked);
  btn.querySelector('svg').setAttribute('fill', postsData[i].liked?'currentColor':'none');
  cnt.textContent = postsData[i].likes;
}
function showCreatePost() {
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:300;display:flex;align-items:flex-end';
  ov.innerHTML = `
    <div style="background:var(--bg-card);border-radius:20px 20px 0 0;width:100%;padding:20px;border-top:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <p style="font-size:15px;font-weight:700;color:var(--text-primary)">Buat Postingan</p>
        <button onclick="this.closest('div[style*=fixed]').remove()" style="background:var(--bg-elevated);border:1px solid var(--border);border-radius:50%;width:28px;height:28px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;color:var(--text-muted)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <textarea placeholder="Bagikan pengalaman atau tipsmu..." style="width:100%;background:var(--bg-input);border:1.5px solid var(--border);border-radius:var(--radius);padding:12px;color:var(--text-primary);font-size:13px;font-family:inherit;resize:none;min-height:90px;outline:none;line-height:1.5"></textarea>
      <div style="display:flex;gap:6px;margin:10px 0">
        <button style="display:flex;align-items:center;gap:5px;padding:7px 12px;border-radius:var(--radius-full);background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-secondary);font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> Foto
        </button>
        <button style="display:flex;align-items:center;gap:5px;padding:7px 12px;border-radius:var(--radius-full);background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-secondary);font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> Hasil Scan
        </button>
      </div>
      <button class="btn btn-primary btn-block" onclick="this.closest('div[style*=fixed]').remove()">Post Sekarang</button>
      <div style="height:12px"></div>
    </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target===ov) ov.remove(); });
}
