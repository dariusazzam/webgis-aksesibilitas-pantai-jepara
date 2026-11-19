/**
 * Script Interaktivitas Halaman SIG Pesisir Jepara
 * Vanilla JavaScript Murni (Tanpa framework eksternal)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    // Tutup menu mobile ketika salah satu link diklik
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }

  // 2. Active Link on Scroll (Intersection Observer)
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // 3. Filter Interaktif Tabel Data Objek Wisata
  const filterButtons = document.querySelectorAll('.filter-btn');
  const tableRows = document.querySelectorAll('#spatial-data-table tbody tr');
  const counterText = document.getElementById('filter-counter');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Perbarui tombol aktif
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');
      let visibleCount = 0;

      tableRows.forEach(row => {
        const rowTier = row.getAttribute('data-tier');
        
        if (filterVal === 'all' || rowTier === filterVal) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });

      // Perbarui counter keterangan
      if (counterText) {
        counterText.textContent = `Menampilkan ${visibleCount} dari ${tableRows.length} objek wisata`;
      }
    });
  });
});
