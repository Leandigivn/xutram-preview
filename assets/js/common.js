/* Xứ Trầm — dữ liệu & hành vi dùng chung cho cả 3 direction trang chủ */
(function () {
  const IMG = 'assets/img/';

  // Câu hỏi luân phiên (khối 03) — có câu nền tảng
  const questions = [
    { q: 'Trầm hương hình thành trong cây dó như thế nào?', tag: 'Nền tảng' },
    { q: 'Làm sao phân biệt trầm tự nhiên và trầm cấy?', tag: 'Nhận biết' },
    { q: 'Vì sao cùng là trầm mà giá chênh nhau hàng chục lần?', tag: 'Đánh giá' },
    { q: 'Trầm “chìm nước” có phải lúc nào cũng tốt hơn?', tag: 'Hiểu đúng' },
    { q: 'Đốt nụ trầm hằng ngày cần lưu ý điều gì?', tag: 'Đời sống' },
    { q: 'Bảo quản vòng trầm thế nào để giữ mùi lâu?', tag: 'Đời sống' },
  ];

  // Sản phẩm tiêu biểu (khối 06) — GIÁ MINH HỌA, chờ chủ dự án cung cấp giá thật
  const products = [
    { id: 'nhang-di-san', name: 'Nhang cây Di Sản', line: 'Nhang', spec: 'Hộp 40 cây · 30 cm', price: 350000, img: 'p-nhang-disan.jpg', needs: ['thuong-huong', 'hang-ngay'] },
    { id: 'nu-di-san', name: 'Nụ trầm Di Sản', line: 'Nụ', spec: 'Hộp 50 nụ', price: 280000, img: 'p-nu-disan.jpg', needs: ['thuong-huong', 'hang-ngay'] },
    { id: 'nu-hao-hang', name: 'Nụ trầm Hảo Hạng', line: 'Nụ', spec: 'Hộp 50 nụ', price: 450000, img: 'p-nu-haohang.jpg', needs: ['thuong-huong', 'qua-tang'] },
    { id: 'nu-tuyet-pham', name: 'Nụ trầm Tuyệt Phẩm', line: 'Nụ', spec: 'Hộp 50 nụ', price: 890000, img: 'p-nu-tuyetpham.jpg', needs: ['thuong-huong', 'qua-tang'] },
    { id: 'thanh-tram', name: 'Thanh Trầm', line: 'Nhang', spec: 'Hộp nhang không tăm', price: 520000, img: 'p-thanhtram.jpg', needs: ['thuong-huong', 'hang-ngay'] },
    { id: 'van-may', name: 'Trầm Vân Mây', line: 'Nụ', spec: 'Hộp 20 vân', price: 690000, img: 'p-vanmay.jpg', needs: ['thuong-huong', 'qua-tang'] },
    { id: 'vong-tram', name: 'Vòng trầm 108 hạt', line: 'Vòng & chuỗi', spec: 'Hạt 8 mm', price: 1200000, from: true, img: 'p-vong-2.jpg', needs: ['trang-suc', 'qua-tang'] },
    { id: 'combo-an-nhien', name: 'Bộ quà An Nhiên', line: 'Bộ quà tặng', spec: 'Lư, nhang, nụ, kẹp', price: 1450000, img: 'p-combo-annhien.jpg', needs: ['qua-tang'] },
    { id: 'combo-xu-tram', name: 'Bộ Xứ Trầm', line: 'Bộ quà tặng', spec: 'Hộp gỗ, nhang, miếng', price: 980000, img: 'p-combo-xutram.jpg', needs: ['qua-tang', 'thuong-huong'] },
    { id: 'tram-canh', name: 'Trầm cảnh độc bản', line: 'Trầm cảnh', spec: 'Mỗi tác phẩm một bản', price: null, img: 'p-tramcanh-2.jpg', needs: ['suu-tam', 'trang-tri'] },
  ];

  const needs = [
    { id: 'all', label: 'Tất cả' },
    { id: 'thuong-huong', label: 'Thưởng hương' },
    { id: 'hang-ngay', label: 'Dùng hằng ngày' },
    { id: 'qua-tang', label: 'Quà tặng' },
    { id: 'trang-suc', label: 'Trang sức' },
    { id: 'suu-tam', label: 'Sưu tầm' },
    { id: 'trang-tri', label: 'Trang trí' },
  ];

  const articles = [
    { t: 'Cây dó bầu và cơ chế “tự chữa lành” tạo nên trầm', cat: 'Kiến thức nền tảng', meta: 'Bài nền tảng · 12 phút đọc', img: 'agar-pieces.jpg' },
    { t: 'Năm tiêu chí tự quan sát một miếng trầm — và giới hạn của chúng', cat: 'Nhận biết & đánh giá', meta: 'Hướng dẫn · 9 phút đọc', img: 'hands-wood-v2.jpg' },
    { t: 'Một ngày tách dăm cùng nghệ nhân Vạn Thắng', cat: 'Làng nghề & nghệ nhân', meta: 'Video · 4 phút', img: 'artisan-old.jpg', video: true },
    { t: '“Trầm càng đen càng tốt?” — điều đúng và chưa đủ căn cứ', cat: 'Hiểu đúng về trầm', meta: 'Phản biện · 7 phút đọc', img: 'hands-chips.jpg' },
  ];

  const activities = [
    { t: 'Thưởng hương', d: 'Cảm nhận hương trầm qua từng cách dùng: nụ, nhang, xông miếng.', where: 'Hà Nội · Khánh Hòa', img: 'guest-group.jpg' },
    { t: 'Chọn hạt, phối vòng', d: 'Tự tay xem vân, chọn hạt và phối chuỗi theo ý mình.', where: 'Hà Nội · Khánh Hòa', img: 'guest-look.jpg' },
    { t: 'Gặp nghệ nhân', d: 'Trò chuyện với người làm nghề khi có chương trình.', where: 'Khánh Hòa', img: 'guest-bowl.jpg' },
    { t: 'Tham quan làng nghề', d: 'Đến Vạn Thắng xem tách dăm, chế tác thủ công.', where: 'Vạn Thắng, Vạn Ninh', img: 'village-workshop.jpg' },
  ];

  const places = [
    { t: 'Xứ Trầm Hà Nội', d: 'Không gian thưởng hương & tư vấn', addr: 'Địa chỉ đang cập nhật', km: '' },
    { t: 'Xứ Trầm Khánh Hòa', d: 'Showroom · Trải nghiệm · Mua sắm', addr: 'Địa chỉ đang cập nhật', km: '' },
    { t: 'Làng nghề Vạn Thắng', d: 'Nhà trưng bày & xưởng chế tác của HTX', addr: 'Vạn Thắng, Vạn Ninh, Khánh Hòa', km: '' },
  ];

  const fmt = (n) => n == null ? 'Liên hệ tư vấn' : n.toLocaleString('vi-VN') + 'đ';

  // Kết quả tìm kiếm mẫu — phân nhóm Kiến thức / Sản phẩm / Trải nghiệm
  function searchAll(term) {
    const t = term.trim().toLowerCase();
    if (!t) return null;
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const nt = norm(t);
    const k = [...questions.map(x => ({ t: x.q, s: x.tag })), ...articles.map(a => ({ t: a.t, s: a.cat }))].filter(x => norm(x.t + x.s).includes(nt));
    const p = products.filter(x => norm(x.name + x.line).includes(nt)).map(x => ({ t: x.name, s: fmt(x.price) }));
    const e = activities.filter(x => norm(x.t + x.d).includes(nt)).map(x => ({ t: x.t, s: x.where }));
    return { 'Kiến thức': k.slice(0, 4), 'Sản phẩm': p.slice(0, 4), 'Trải nghiệm': e.slice(0, 3) };
  }

  function wireSearch(root) {
    root.querySelectorAll('[data-search]').forEach((box) => {
      const input = box.querySelector('input');
      const out = box.querySelector('[data-search-results]');
      const rot = box.querySelector('[data-rotate]');
      const chips = box.querySelector('[data-chips]');
      if (chips) chips.innerHTML = questions.map(x => `<button type="button" class="chip" data-q="${x.q}"><span>${x.tag}</span>${x.q}</button>`).join('');
      // Câu hỏi luân phiên trong placeholder
      if (rot) {
        let i = 0;
        const show = () => { rot.textContent = questions[i % questions.length].q; rot.classList.remove('in'); void rot.offsetWidth; rot.classList.add('in'); i++; };
        show(); setInterval(() => { if (!input.value) show(); }, 3800);
        input.addEventListener('input', () => rot.style.opacity = input.value ? 0 : '');
      }
      const render = () => {
        if (!out) return;
        const r = searchAll(input.value);
        if (!r) { out.hidden = true; return; }
        const html = Object.entries(r).map(([g, items]) => `<div class="sr-group"><div class="sr-h">${g}<small>${items.length}</small></div>${items.length ? items.map(x => `<a href="#" class="sr-i">${x.t}<small>${x.s}</small></a>`).join('') : '<div class="sr-none">Chưa có kết quả</div>'}</div>`).join('');
        out.innerHTML = html; out.hidden = false;
      };
      input.addEventListener('input', render);
      box.addEventListener('click', (e) => {
        const c = e.target.closest('[data-q]');
        if (c) { input.value = c.dataset.q; input.dispatchEvent(new Event('input')); input.focus(); }
      });
      document.addEventListener('click', (e) => { if (out && !box.contains(e.target)) out.hidden = true; });
      box.addEventListener('submit', (e) => { e.preventDefault(); render(); });
    });
  }

  // Bộ lọc nhu cầu (khối 06)
  function wireNeeds(root, renderCard, limit) {
    root.querySelectorAll('[data-needs]').forEach((wrap) => {
      const tabs = wrap.querySelector('[data-need-tabs]');
      const grid = wrap.querySelector('[data-product-grid]');
      tabs.innerHTML = needs.map((n, i) => `<button type="button" class="need${i === 0 ? ' on' : ''}" data-need="${n.id}">${n.label}</button>`).join('');
      const draw = (id) => {
        const list = products.filter(p => id === 'all' || p.needs.includes(id)).slice(0, limit || 8);
        grid.innerHTML = list.map(renderCard).join('');
        grid.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' });
      };
      tabs.addEventListener('click', (e) => {
        const b = e.target.closest('[data-need]'); if (!b) return;
        tabs.querySelectorAll('.need').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.need);
      });
      draw('all');
    });
  }

  // Giỏ hàng mẫu
  function wireCart() {
    let n = 0;
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-add]'); if (!b) return;
      e.preventDefault(); n++;
      document.querySelectorAll('[data-cart-count]').forEach(x => { x.textContent = n; x.classList.remove('bump'); void x.offsetWidth; x.classList.add('bump'); });
      toast('Đã thêm “' + b.dataset.add + '” vào giỏ (bản mẫu)');
    });
  }

  function toast(msg) {
    let t = document.querySelector('.xt-toast');
    if (!t) { t = document.createElement('div'); t.className = 'xt-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2400);
  }

  // Form đăng ký trải nghiệm
  function wireForms() {
    document.querySelectorAll('[data-register]').forEach(f => f.addEventListener('submit', (e) => {
      e.preventDefault(); toast('Đã ghi nhận đăng ký — Xứ Trầm sẽ liên hệ xác nhận lịch (bản mẫu)'); f.reset();
    }));
  }

  // Hiện dần khi cuộn
  function wireReveal() {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
  }

  function wireMenu() {
    document.querySelectorAll('[data-menu-toggle]').forEach(b => b.addEventListener('click', () => document.body.classList.toggle('menu-open')));
  }

  window.XT = { IMG, questions, products, needs, articles, activities, places, fmt, wireSearch, wireNeeds, wireCart, wireForms, wireReveal, wireMenu, toast,
    init(opts = {}) { wireSearch(document); wireCart(); wireForms(); wireReveal(); wireMenu(); if (opts.card) wireNeeds(document, opts.card, opts.limit); } };
})();
