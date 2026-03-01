// Cache elemen utama navigasi yang dipakai di beberapa interaksi.
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const navbar = document.getElementById('navbar');
const yearEl = document.getElementById('year');

// Set tahun copyright footer secara otomatis.
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Toggle menu mobile saat tombol hamburger ditekan.
menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Tutup menu mobile setelah user memilih salah satu link.
document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Ubah padding navbar ketika halaman di-scroll agar header lebih ringkas.
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('py-0.5');
  } else {
    navbar.classList.remove('py-0.5');
  }
});

// Animasi reveal saat elemen masuk ke viewport (sekali tampil).
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((el, i) => {
  // Beri efek stagger supaya kemunculan elemen tidak bersamaan.
  el.style.transitionDelay = `${Math.min(i * 60, 380)}ms`;
  revealObserver.observe(el);
});

// Counter metrik hero yang naik bertahap saat section terlihat.
const counts = document.querySelectorAll('.count');
let countStarted = false;

const animateCounts = () => {
  if (countStarted) return;
  countStarted = true;

  counts.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    let value = 0;
    const increment = Math.max(1, Math.round(target / 80));

    const timer = setInterval(() => {
      value += increment;
      if (value >= target) {
        value = target;
        clearInterval(timer);
      }
      counter.textContent = value;
    }, 24);
  });
};

// Jalankan animasi counter hanya ketika wrapper counter terlihat.
const counterWrapper = document.querySelector('.count')?.closest('.grid');
if (counterWrapper) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounts();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );

  counterObserver.observe(counterWrapper);
}

// Rotasi slide hero otomatis (aman bila elemen slider tidak ada).
const slides = document.querySelectorAll('#heroSlider .slide');
let currentSlide = 0;

setInterval(() => {
  if (slides.length < 2) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}, 3500);

// Efek spotlight yang mengikuti posisi cursor (desktop saja).
const cursorFx = document.getElementById('cursorFx');
if (cursorFx && window.matchMedia('(min-width: 768px)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorFx.style.left = `${e.clientX}px`;
    cursorFx.style.top = `${e.clientY}px`;
  });
}

// Efek tilt 3D pada card saat digerakkan mouse.
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) scale(1)';
  });
});

// Filter katalog berdasarkan kategori tombol yang dipilih.
const filterButtons = document.querySelectorAll('.filter-btn');
const catalogCards = document.querySelectorAll('.catalog-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');

    catalogCards.forEach((card) => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// Accordion FAQ: hanya satu item terbuka dalam satu waktu.
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question?.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('open');
      const otherAnswer = otherItem.querySelector('.faq-answer');
      if (otherAnswer) {
        otherAnswer.style.maxHeight = null;
      }
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// Tampilkan toast konfirmasi singkat setelah form dikirim.
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

// Ekspos ke window karena dipanggil lewat atribut onsubmit di HTML.
window.showToast = showToast;
