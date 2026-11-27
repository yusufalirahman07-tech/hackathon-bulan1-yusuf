const menuItems = [
  {
    id: 1,
    name: "Mie Ayam Original",
    category: "makanan",
    desc: "Mie kenyal dengan topping ayam kecap gurih, sawi hijau, dan kuah kaldu terpisah.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><ellipse cx="32" cy="48" rx="18" ry="4" fill="#E7D8C9"/><path d="M14 30 C14 43, 50 43, 50 30 Z" fill="#D94826"/><path d="M16 30 Q32 24 48 30" stroke="#F4A261" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    id: 2,
    name: "Mie Ayam Bakso",
    category: "makanan",
    desc: "Mie ayam racikan khas ditambah tiga butir bakso sapi kenyal dan bawang goreng.",
    price: 20000,
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><ellipse cx="32" cy="48" rx="18" ry="4" fill="#E7D8C9"/><path d="M14 30 C14 43, 50 43, 50 30 Z" fill="#2B1810"/><circle cx="24" cy="26" r="4.5" fill="#9C6644"/><circle cx="33" cy="25" r="4.5" fill="#9C6644"/></svg>`
  },
  {
    id: 3,
    name: "Mie Ayam Pangsit Rebus",
    category: "makanan",
    desc: "Disajikan bersama pangsit isi daging ayam lembut yang direbus dalam kaldu gurih.",
    price: 19000,
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><ellipse cx="32" cy="48" rx="18" ry="4" fill="#E7D8C9"/><path d="M14 30 C14 43, 50 43, 50 30 Z" fill="#D94826"/></svg>`
  },
  {
    id: 4,
    name: "Mie Ayam Komplit",
    category: "makanan",
    desc: "Porsi lengkap dengan ayam kecap, dua bakso sapi, pangsit rebus, dan ceker lunak.",
    price: 24000,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><ellipse cx="32" cy="48" rx="19" ry="4" fill="#E7D8C9"/><path d="M13 30 C13 44, 51 44, 51 30 Z" fill="#2B1810"/></svg>`
  },
  {
    id: 5,
    name: "Es Teh Manis",
    category: "minuman",
    desc: "Teh melati seduh segar dengan gula asli dan es batu kristal dingin.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M22 18 L25 48 L39 48 L42 18 Z" fill="#C86D2D"/></svg>`
  },
  {
    id: 6,
    name: "Es Jeruk Peras",
    category: "minuman",
    desc: "Perasan jeruk pontianak segar manis asam alami, pas menemani mie ayam hangat.",
    price: 7000,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M22 18 L25 48 L39 48 L42 18 Z" fill="#F59E0B"/></svg>`
  },
  {
    id: 7,
    name: "Teh Hangat Tawar",
    category: "minuman",
    desc: "Seduhan teh wangi hangat tanpa gula untuk menetralkan rasa gurih setelah makan.",
    price: 4000,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
    svg: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M20 26 H40 V42 C40 46, 20 46, 20 42 Z" fill="#D94826"/></svg>`
  }
];

const pitchSlides = [
  {
    tag: "01 • THE HOOK",
    title: "Bosan Mie Ayam Pesan-Antar yang Sudah Melar?",
    subtitle: "Mie Ayam Gacor menghadirkan mie kenyal buatan sendiri dengan kemasan kuah terpisah yang diantar selagi hangat tanpa antre.",
    bullets: [
      "Target utama: Mahasiswa & pekerja di Yogyakarta yang butuh makan siang cepat dan berkualitas.",
      "Pemesanan selesai dalam 30 detik melalui katalog digital interaktif.",
      "Garansi sajian hangat dalam 20 menit dengan gratis ongkir radius 3 km."
    ]
  },
  {
    tag: "02 • THE PROBLEM",
    title: "Tantangan Kuliner Harian Pelanggan",
    subtitle: "Tiga masalah nyata yang membuat pengalaman membeli mie ayam menjadi kurang nyaman:",
    bullets: [
      "Mie cepat mengembang & lembek saat dibungkus karena kuah dicampur sejak awal.",
      "Antrean panjang di kedai menyita waktu istirahat siang yang terbatas.",
      "Pencatatan manual berisiko salah hitung topping dan tidak transparan."
    ]
  },
  {
    tag: "03 • THE SOLUTION",
    title: "Pesan Cepat, Kuah Terpisah, Struk Otomatis",
    subtitle: "Menggabungkan kualitas dapur tradisional dengan efisiensi sistem pemesanan web:",
    bullets: [
      "Kemasan kuah kaldu terpisah menjaga tekstur mie tetap kenyal sampai tujuan.",
      "Katalog digital langsung menghitung subtotal dan menerbitkan nomor antrean otomatis.",
      "Pilihan pembayaran fleksibel (QRIS, Tunai/COD, Transfer Bank)."
    ]
  },
  {
    tag: "04 • PROOF & DEMO",
    title: "Bukti Kualitas & Simulasi Sistem Langsung",
    subtitle: "Sistem telah teruji menangani alur pemilihan menu hingga pencetakan struk:",
    bullets: [
      "Live Demo interaktif tersedia langsung di landing page untuk simulasi transaksi.",
      "Validasi keranjang mencegah pesanan kosong atau data pelanggan yang tidak lengkap.",
      "Menu terkurasi: 4 varian Mie Ayam autentik & 3 minuman pendamping."
    ]
  },
  {
    tag: "05 • IMPACT & VALUE",
    title: "Dampak Efisiensi & Nilai Tambah",
    subtitle: "Perbandingan nyata sebelum dan sesudah penerapan sistem Mie Ayam Gacor:",
    bullets: [
      "75% lebih hemat waktu dibandingkan mengantre secara konvensional di kedai.",
      "0% kesalahan hitung nota berkat kalkulasi otomatis pada setiap detail pesanan.",
      "Rata-rata nilai transaksi (AOV) Rp24.000 dengan margin bahan baku yang sehat."
    ]
  },
  {
    tag: "06 • ARSITEKTUR SISTEM",
    title: "Struktur Data Relasional 6 Tabel",
    subtitle: "Fondasi teknis yang rapi dan siap dikembangkan:",
    bullets: [
      "Entitas terstruktur: PELANGGAN, PESANAN, DETAIL_PESANAN, PRODUK, KATEGORI, PEMBAYARAN.",
      "Dibangun dengan HTML5, CSS3 murni, dan Vanilla JavaScript yang sangat ringan.",
      "Dokumentasi lengkap meliputi ERD, Flowchart, dan Pseudocode."
    ]
  },
  {
    tag: "07 • FUTURE ROADMAP",
    title: "Tujuan & Peta Jalan Ke Depan",
    subtitle: "Rencana pertumbuhan Mie Ayam Gacor dalam 4 fase strategis:",
    bullets: [
      "Fase 1–2: Peluncuran MVP web, integrasi pembayaran QRIS, dan notifikasi WhatsApp.",
      "Fase 3: Migrasi ke database cloud & dashboard layar dapur real-time.",
      "Fase 4: Pembukaan 2 dapur satelit baru di sekitar area kampus Yogyakarta."
    ]
  },
  {
    tag: "08 • CALL TO ACTION",
    title: "Mari Nikmati Mie Ayam Gacor Sekarang!",
    subtitle: "Coba langsung simulasi pemesanan di landing page atau hubungi tim kami:",
    bullets: [
      "Lokasi Kedai: Jl. Merdeka Raya No. 18, Yogyakarta (Buka 09.00–21.00 WIB).",
      "Kontak & Kemitraan: WhatsApp 0812-3456-7890 | halo@mieayamgacor.example.",
      "Terima kasih kepada dewan juri dan seluruh tim pengembang."
    ]
  }
];

let cart = [];
let orderCounter = 1;
let currentSlide = 0;
let toastTimer = null;

function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function renderMenu(filter = "all") {
  const grid = document.getElementById("menu-grid");
  const filtered = filter === "all" ? menuItems : menuItems.filter(item => item.category === filter);

  grid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div>
        <div class="menu-thumb">
          <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="menu-fallback">${item.svg}</div>
          <span class="menu-cat-badge">${item.category === "makanan" ? "Mie Ayam" : "Minuman"}</span>
        </div>
        <div class="menu-body">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
      <div class="menu-footer">
        <span class="menu-price">${formatRupiah(item.price)}</span>
        <button type="button" class="btn-add" onclick="addToCart(${item.id})">Tambah</button>
      </div>
    </article>
  `).join("");
}

function filterMenu(category) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === category);
  });
  renderMenu(category);
}

function addToCart(id) {
  const product = menuItems.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} ditambahkan ke pesanan`);
}

/* Simulasi cepat pada bagian Proof & Demo */
function runDemoOrder() {
  addToCart(4); // Mie Ayam Komplit
  addToCart(5); // Es Teh Manis
  openOrderModal();
}

function updateQty(id, delta) {
  const index = cart.findIndex(c => c.id === id);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("nav-badge").textContent = totalQty;
  document.getElementById("cart-total").textContent = formatRupiah(totalPrice);
  document.getElementById("receipt-no").textContent = `MG-${String(orderCounter).padStart(4, "0")}`;

  const container = document.getElementById("cart-items-container");
  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart">Belum ada item. Pilih menu terlebih dahulu.</p>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatRupiah(item.price)} x ${item.qty}</span>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
        <span class="qty-val">${item.qty}</span>
        <button type="button" class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
      <div class="cart-subtotal">${formatRupiah(item.price * item.qty)}</div>
    </div>
  `).join("");
}

function openOrderModal() {
  updateCartUI();
  document.getElementById("order-modal").classList.add("open");
}

function closeOrderModal() {
  document.getElementById("order-modal").classList.remove("open");
}

function submitOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Keranjang masih kosong! Pilih menu dulu ya.");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const payment = document.getElementById("cust-payment").value;
  const receiptId = `MG-${String(orderCounter).padStart(4, "0")}`;

  orderCounter++;
  cart = [];
  updateCartUI();
  document.getElementById("checkout-form").reset();
  closeOrderModal();
  showToast(`Pesanan ${receiptId} a.n. ${name} (${payment}) diterima!`);
}

function switchDocTab(tab) {
  ["erd", "flowchart", "pseudocode"].forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle("active", t === tab);
    document.getElementById(`panel-${t}`).classList.toggle("hidden", t !== tab);
  });
}

function renderSlide() {
  const slide = pitchSlides[currentSlide];
  const progress = ((currentSlide + 1) / pitchSlides.length) * 100;

  document.getElementById("deck-progress").style.width = `${progress}%`;
  document.getElementById("slide-counter").textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(pitchSlides.length).padStart(2, "0")}`;

  document.getElementById("slide-content").innerHTML = `
    <div>
      <span class="pill-tag">${slide.tag}</span>
      <h3>${slide.title}</h3>
      <p class="slide-subtitle">${slide.subtitle}</p>
      <ul class="slide-list">
        ${slide.bullets.map(text => `
          <li>
            <span class="slide-bullet-dot"></span>
            <span>${text}</span>
          </li>
        `).join("")}
      </ul>
    </div>
  `;

  document.getElementById("deck-dots").innerHTML = pitchSlides.map((_, idx) => `
    <button type="button" class="dot-btn ${idx === currentSlide ? "active" : ""}" onclick="goToSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
  `).join("");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % pitchSlides.length;
  renderSlide();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + pitchSlides.length) % pitchSlides.length;
  renderSlide();
}

function goToSlide(idx) {
  currentSlide = idx;
  renderSlide();
}

function toggleFullscreenDeck() {
  const deck = document.getElementById("deck-container");
  if (!document.fullscreenElement) {
    deck.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

document.getElementById("order-modal").addEventListener("click", function(e) {
  if (e.target === this) closeOrderModal();
});

document.addEventListener("keydown", function(e) {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});

renderMenu("all");
updateCartUI();
renderSlide();