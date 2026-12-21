/* Thanh chuyển phiên bản giữ vị trí khối đang xem */
(function () {
  const SERIES = {
    v1: { label: 'Direction', list: [
      { k: 'a', file: 'a.html', name: 'Thớ Gỗ', sub: 'Thư viện tư liệu · biên tập' },
      { k: 'b', file: 'b.html', name: 'Vân Trầm', sub: 'Điện ảnh làng nghề · cảm xúc' },
      { k: 'c', file: 'c.html', name: 'Ô Chữ', sub: 'Hệ lưới logo · đương đại' } ] },
    v2: { label: 'Vân Trầm', list: [
      { k: 'b2', file: 'b2.html', name: 'Hương Khói', sub: 'Ảnh nghệ thuật · khói bay' },
      { k: 'b3', file: 'b3.html', name: 'Hành Trình', sub: 'Cuộn ngang · chọn trầm' } ] },
  };
  const S = SERIES[document.documentElement.dataset.series || 'v1'];
  const V = S.list;
  const cur = document.documentElement.dataset.direction;
  try { localStorage.setItem('xt-direction', cur); } catch (e) {}

  const css = `
  .xts{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;
    background:rgba(28,25,22,.86);backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.08);
    font:500 13px/1.1 "Be Vietnam Pro",system-ui,sans-serif;color:#efe7da;transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .3s}
  .xts.min{transform:translateX(-50%) translateY(calc(100% + 30px))}
  .xts .lbl{padding:0 10px 0 12px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;opacity:.55;white-space:nowrap}
  .xts a{white-space:nowrap;display:flex;align-items:center;gap:8px;padding:8px 14px 8px 8px;border-radius:999px;color:inherit;text-decoration:none;transition:background .2s}
  .xts a:hover{background:rgba(255,255,255,.08)}
  .xts a b{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.1);font-size:12px}
  .xts a.on{background:#f7f3ec;color:#292521}.xts a.on b{background:#98382e;color:#fff}
  .xts a span small{display:block;font-size:10px;opacity:.6;margin-top:2px;font-weight:400}
  .xts .x{width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;opacity:.6;font-size:16px}
  .xts .x:hover{opacity:1;background:rgba(255,255,255,.08)}
  .xts-tab{position:fixed;right:16px;bottom:16px;z-index:9998;border:0;border-radius:999px;padding:10px 14px;background:#292521;color:#f7f3ec;font:600 12px "Be Vietnam Pro",sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.3);display:none}
  .xts.min + .xts-tab{display:block}
  @media (max-width:720px){.xts .lbl,.xts a span small{display:none}.xts a{padding:6px 10px 6px 6px}.xts{bottom:10px}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const bar = document.createElement('nav'); bar.className = 'xts'; bar.setAttribute('aria-label', 'Chuyển phiên bản thiết kế');
  bar.innerHTML = `<span class="lbl">${S.label}</span>` + V.map(v => `<a href="${v.file}" data-k="${v.k}" class="${v.k === cur ? 'on' : ''}" title="${v.sub}"><b>${v.k.toUpperCase()}</b><span>${v.name}<small>${v.sub}</small></span></a>`).join('') + `<button class="x" title="Thu gọn" aria-label="Thu gọn">×</button>`;
  const tab = document.createElement('button'); tab.className = 'xts-tab'; tab.textContent = S.label + " " + cur.toUpperCase() + " ▴";
  document.body.append(bar, tab);
  bar.querySelector('.x').onclick = () => bar.classList.add('min');
  tab.onclick = () => bar.classList.remove('min');

  // Khối đang xem gần đầu màn hình nhất
  function currentBlock() {
    let best = null, bd = Infinity;
    document.querySelectorAll('[id^="khoi-"]').forEach(el => { const d = Math.abs(el.getBoundingClientRect().top - 80); if (el.getBoundingClientRect().top < innerHeight * .6 && d < bd) { bd = d; best = el.id; } });
    return best;
  }
  bar.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-k]'); if (!a) return;
    e.preventDefault(); const b = currentBlock();
    location.href = a.getAttribute('href') + (b && scrollY > 200 ? '#' + b : '');
  });
  // Nội dung render bằng JS làm lệch vị trí hash → cuộn lại sau khi tải xong
  if (location.hash.startsWith('#khoi-')) setTimeout(() => {
    const el = document.querySelector(location.hash); if (!el) return;
    document.documentElement.style.scrollBehavior = 'auto';
    el.querySelectorAll('.rv').forEach(x => x.classList.add('is-in'));
    scrollTo(0, el.getBoundingClientRect().top + scrollY - 70);
    setTimeout(() => document.documentElement.style.scrollBehavior = '', 100);
  }, 250);
  document.addEventListener('keydown', (e) => {
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    if (!/^[1-3]$/.test(e.key)) return;
    const version = S === SERIES.v2 ? V.find(v => v.k === `b${e.key}`) : V[Number(e.key) - 1];
    if (version) bar.querySelector(`[data-k="${version.k}"]`).click();
  });
})();
