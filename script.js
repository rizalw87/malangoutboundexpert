/**
 * EO Outbound Batu Adventure
 * Main JavaScript - All features & interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ============================================================
  // 1. NAVBAR SCROLL EFFECT
  // ============================================================
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run on load

  // ============================================================
  // 2. MOBILE NAV TOGGLE
  // ============================================================
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('active'));
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // ============================================================
  // 3. BACK TO TOP BUTTON
  // ============================================================
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ============================================================
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (animateElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animations
          setTimeout(() => {
            entry.target.classList.add('animated');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));
  }

  // ============================================================
  // 5. COUNTER ANIMATION (Stats on index page)
  // ============================================================
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (statNumbers.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-count'));
      const duration = 2000;
      const start = 0;
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * eased);

        el.textContent = current.toLocaleString('id-ID') + '+';

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };
      requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  // ============================================================
  // 6. FAQ ACCORDION
  // ============================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        faqItems.forEach(i => i.classList.remove('active'));

        // Open clicked if it wasn't active
        if (!isActive) {
          item.classList.add('active');
        }

        // Update aria
        question.setAttribute('aria-expanded', !isActive);
      });

      // Keyboard support
      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          question.click();
        }
      });
    }
  });

  // ============================================================
  // 7. GALLERY LIGHTBOX (Index page)
  // ============================================================
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item[data-src]');

  if (lightboxModal && galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.getAttribute('data-src');
        const alt = item.querySelector('img')?.alt || 'Galeri foto outbound';
        if (lightboxImg) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
        }
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ============================================================
  // 8. BLOG DETAIL MODAL (Blog page)
  // ============================================================
  const blogDetailModal = document.getElementById('blogDetailModal');
  const blogDetailContent = document.getElementById('blogDetailContent');
  const blogDetailClose = document.getElementById('blogDetailClose');

  const blogData = {
    1: {
      title: '10 Tips Sukses Mengadakan Outbound Team Building di Batu Malang',
      category: 'Team Building',
      date: '20 Februari 2026',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80',
      content: `
        <h2>10 Tips Sukses Mengadakan Outbound Team Building di Batu Malang</h2>
        <p><em>Dipublikasikan: 20 Februari 2026 | Kategori: Team Building | Waktu baca: 8 menit</em></p>
        <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80" alt="Outbound team building di Batu Malang" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Mengadakan kegiatan outbound team building yang sukses membutuhkan perencanaan matang. Berikut adalah 10 tips penting yang harus Anda perhatikan:</p>

        <h3>1. Tentukan Tujuan yang Jelas</h3>
        <p>Sebelum memilih kegiatan, pastikan Anda memiliki tujuan yang jelas. Apakah ingin meningkatkan komunikasi tim? Mempererat hubungan antar departemen? Atau sekedar refreshing? Tujuan yang jelas akan membantu event organizer merancang program yang tepat.</p>

        <h3>2. Pilih Waktu yang Tepat</h3>
        <p>Hindari jadwal di akhir quarter atau saat deadline project. Pilih waktu di mana semua anggota tim bisa berpartisipasi tanpa tekanan pekerjaan. Untuk Batu Malang, musim kemarau (April-Oktober) adalah waktu terbaik.</p>

        <h3>3. Kenali Profil Peserta</h3>
        <p>Perhatikan usia, kondisi fisik, dan preferensi peserta. Jangan paksa semua orang melakukan aktivitas berat. Pastikan ada variasi kegiatan yang bisa dinikmati semua orang.</p>

        <h3>4. Pilih Venue dengan Fasilitas Lengkap</h3>
        <p>Batu Malang memiliki banyak venue outbound berkualitas. Pilih yang menyediakan toilet bersih, tempat berteduh, P3K, dan akses yang mudah. Area Selecta, Songgoriti, dan Coban Rondo adalah pilihan favorit.</p>

        <h3>5. Gunakan Event Organizer Berpengalaman</h3>
        <p>EO profesional seperti Outbound Batu Adventure memiliki pengalaman dan perlengkapan yang memadai. Mereka juga memahami psikologi kelompok dan bisa menyesuaikan program sesuai kebutuhan.</p>

        <h3>6. Persiapkan Rencana Cadangan</h3>
        <p>Cuaca di pegunungan Batu bisa berubah tiba-tiba. Pastikan ada backup plan untuk kegiatan indoor jika hujan turun.</p>

        <h3>7. Sediakan Makanan dan Minuman Cukup</h3>
        <p>Aktivitas outdoor membutuhkan energi ekstra. Pastikan ada air mineral yang cukup, snack, dan makanan utama yang mengenyangkan.</p>

        <h3>8. Dokumentasikan Setiap Momen</h3>
        <p>Hire fotografer profesional atau pastikan EO menyediakan layanan dokumentasi. Foto dan video akan menjadi kenangan berharga bagi tim.</p>

        <h3>9. Lakukan Briefing dan Evaluasi</h3>
        <p>Jelaskan tujuan dan aturan kegiatan di awal. Setelah selesai, lakukan evaluasi bersama untuk mendapatkan feedback dan mengukur pencapaian tujuan.</p>

        <h3>10. Follow Up Setelah Kegiatan</h3>
        <p>Bagikan foto, video, dan feedback setelah kegiatan. Lakukan diskusi ringan di kantor tentang pelajaran yang didapat dari outbound.</p>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>💡 Butuh bantuan mengadakan outbound team building?</strong><br>
          EO Outbound Batu Adventure siap membantu merencanakan dan mengeksekusi kegiatan outbound yang berkesan untuk tim Anda. Hubungi kami sekarang untuk konsultasi gratis!
        </p>
      `
    },
    2: {
      title: 'Rekomendasi 7 Lokasi Outbound Terbaik di Batu untuk Corporate Gathering',
      category: 'Rekomendasi',
      date: '18 Februari 2026',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80',
      content: `
        <h2>Rekomendasi 7 Lokasi Outbound Terbaik di Batu untuk Corporate Gathering</h2>
        <p><em>Dipublikasikan: 18 Februari 2026 | Kategori: Rekomendasi | Waktu baca: 6 menit</em></p>
        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80" alt="Venue outbound terbaik di Batu Malang" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Memilih lokasi yang tepat adalah kunci suksesnya sebuah kegiatan outbound. Berikut 7 lokasi outbound terbaik di Batu Malang yang cocok untuk corporate gathering:</p>

        <h3>1. Taman Wisata Selecta</h3>
        <p>Terletak di ketinggian 1.100 mdpl dengan udara sejuk dan pemandangan pegunungan yang memukau. Selecta menyediakan area outbound yang luas dengan berbagai fasilitas pendukung termasuk kolam renang, taman bunga, dan area BBQ.</p>

        <h3>2. Coban Rondo Waterfall Area</h3>
        <p>Area sekitar Air Terjun Coban Rondo menawarkan suasana hutan pinus yang asri. Terdapat lapangan luas yang cocok untuk outbound fun games dan team building. Suara air terjun menjadi background alami yang menenangkan.</p>

        <h3>3. Songgoriti Highland</h3>
        <p>Kawasan Songgoriti terkenal dengan sumber air panasnya. Area ini menyediakan lahan hijau yang luas untuk kegiatan outbound dengan akses mudah dari pusat Kota Batu. Sangat cocok untuk gathering dengan peserta dalam jumlah besar.</p>

        <h3>4. Kusuma Agrowisata</h3>
        <p>Bagi yang ingin menggabungkan outbound dengan wisata agro, Kusuma Agrowisata adalah pilihan sempurna. Peserta bisa menikmati petik apel, strawberry, dan berbagai kegiatan outbound di area kebun yang luas.</p>

        <h3>5. Batu Rafting Area (Sungai Brantas)</h3>
        <p>Untuk kegiatan outbound adventure, area rafting di Sungai Brantas menawarkan pengalaman memacu adrenalin. Cocok untuk tim yang mencari tantangan dan kebersamaan melalui aktivitas air.</p>

        <h3>6. Jatim Park Area</h3>
        <p>Kawasan Jatim Park memiliki beberapa venue outdoor yang bisa disewa untuk kegiatan outbound. Dilengkapi fasilitas modern dengan akses yang sangat mudah.</p>

        <h3>7. Cangar Hot Spring</h3>
        <p>Terletak di lereng Gunung Arjuno, area Cangar menawarkan suasana pegunungan yang sangat natural. Udaranya yang dingin dan pemandangan hutan tropis menjadikan tempat ini ideal untuk camping outbound dan retreat.</p>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>🏔️ Bingung memilih venue?</strong><br>
          Tim kami akan membantu memilihkan venue terbaik sesuai kebutuhan, jumlah peserta, dan budget Anda. Konsultasi gratis via WhatsApp!
        </p>
      `
    },
    3: {
      title: 'Manfaat Outbound untuk Meningkatkan Produktivitas Karyawan',
      category: 'Insight',
      date: '15 Februari 2026',
      image: 'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=900&q=80',
      content: `
        <h2>Manfaat Outbound untuk Meningkatkan Produktivitas Karyawan</h2>
        <p><em>Dipublikasikan: 15 Februari 2026 | Kategori: Insight | Waktu baca: 7 menit</em></p>
        <img src="https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=900&q=80" alt="Manfaat outbound untuk karyawan" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Kegiatan outbound sering dianggap sebagai ajang refreshing semata. Namun penelitian menunjukkan bahwa outbound yang dirancang dengan baik memiliki dampak signifikan terhadap produktivitas karyawan. Berikut penjelasan lengkapnya:</p>

        <h3>1. Meningkatkan Komunikasi Tim</h3>
        <p>Dalam lingkungan kerja formal, komunikasi antar karyawan sering terbatas pada urusan pekerjaan. Outbound memberikan ruang informal untuk berinteraksi, saling mengenal lebih dekat, dan membangun koneksi personal yang lebih kuat. Menurut studi Harvard Business Review, tim yang memiliki komunikasi personal yang baik 25% lebih produktif.</p>

        <h3>2. Membangun Kepercayaan (Trust)</h3>
        <p>Aktivitas outbound seperti trust fall, blind walk, dan berbagai tantangan tim memaksa peserta untuk saling mempercayai. Kepercayaan ini akan terbawa ke lingkungan kerja, sehingga kolaborasi menjadi lebih lancar dan efisien.</p>

        <h3>3. Mengasah Problem Solving</h3>
        <p>Permainan outbound dirancang untuk melatih kemampuan memecahkan masalah secara kreatif. Peserta belajar berpikir out of the box, berkolaborasi mencari solusi, dan mengambil keputusan cepat dalam tekanan — skill yang sangat relevan di dunia kerja.</p>

        <h3>4. Mengurangi Stres dan Burnout</h3>
        <p>Berada di alam terbuka terbukti menurunkan tingkat kortisol (hormon stres) secara signifikan. Kegiatan fisik dan tawa bersama selama outbound mengembalikan energi positif yang sangat dibutuhkan karyawan.</p>

        <h3>5. Menemukan Potensi Tersembunyi</h3>
        <p>Outbound sering mengungkap bakat dan kemampuan leadership yang tidak terlihat dalam rutinitas kerja sehari-hari. Karyawan yang pendiam di kantor bisa jadi memiliki jiwa kepemimpinan luar biasa saat berada di lapangan.</p>

        <h3>6. Meningkatkan Engagement dan Loyalitas</h3>
        <p>Karyawan yang merasa dihargai dan diperhatikan cenderung lebih loyal. Investasi perusahaan dalam kegiatan outbound menunjukkan kepedulian terhadap well-being karyawan, yang pada akhirnya meningkatkan retensi talenta terbaik.</p>

        <h3>Kapan Waktu yang Tepat?</h3>
        <p>Idealnya, outbound team building dilakukan setidaknya 1-2 kali dalam setahun. Momen terbaik meliputi: awal tahun (goal setting), setelah project besar selesai (reward), atau saat ada anggota tim baru (onboarding).</p>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>📈 Tingkatkan produktivitas tim Anda!</strong><br>
          Konsultasikan kebutuhan team building perusahaan Anda dengan EO Outbound Batu Adventure. Kami rancang program khusus sesuai tujuan organisasi Anda.
        </p>
      `
    },
    4: {
      title: 'Panduan Lengkap Camping Outbound di Batu Malang',
      category: 'Panduan',
      date: '12 Februari 2026',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80',
      content: `
        <h2>Panduan Lengkap Camping Outbound di Batu Malang: Apa yang Harus Dipersiapkan?</h2>
        <p><em>Dipublikasikan: 12 Februari 2026 | Kategori: Panduan | Waktu baca: 9 menit</em></p>
        <img src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80" alt="Camping outbound di Batu Malang" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Camping outbound di Batu Malang menawarkan pengalaman yang tak terlupakan. Udara yang sejuk (15-25°C), pemandangan pegunungan yang menakjubkan, dan suasana alam yang asri menjadi daya tarik utama. Berikut panduan lengkapnya:</p>

        <h3>Perlengkapan Wajib yang Harus Dibawa</h3>
        <ul>
          <li><strong>Pakaian hangat:</strong> Suhu malam di Batu bisa turun hingga 12°C. Bawa jaket tebal, sweater, dan kaos kaki tebal.</li>
          <li><strong>Sleeping bag:</strong> Pilih yang rated untuk suhu 10-15°C agar tidur tetap nyaman.</li>
          <li><strong>Sepatu outdoor:</strong> Gunakan sepatu hiking yang nyaman dan anti-slip.</li>
          <li><strong>Senter/headlamp:</strong> Penerangan sangat penting saat malam di area camping.</li>
          <li><strong>Obat-obatan pribadi:</strong> Paracetamol, minyak kayu putih, dan obat pribadi.</li>
          <li><strong>Power bank:</strong> Akses listrik mungkin terbatas di beberapa lokasi.</li>
        </ul>

        <h3>Tips Cuaca</h3>
        <p>Batu berada di dataran tinggi dengan cuaca yang bisa berubah cepat. Musim terbaik untuk camping adalah April-Oktober (kemarau). Jika camping di musim hujan (November-Maret), pastikan membawa jas hujan dan tenda yang waterproof.</p>

        <h3>Lokasi Camping Populer</h3>
        <ul>
          <li><strong>Coban Rondo Camp Site:</strong> Suasana hutan pinus yang tenang.</li>
          <li><strong>Gunung Panderman basecamp:</strong> Untuk yang ingin kombinasi hiking.</li>
          <li><strong>Area Cangar:</strong> Dekat sumber air panas alami.</li>
          <li><strong>Desa Wisata Oro-Oro Ombo:</strong> Suasana pedesaan yang authentic.</li>
        </ul>

        <h3>Kegiatan yang Bisa Dilakukan</h3>
        <p>Selain camping biasa, Anda bisa menggabungkan dengan outbound games, api unggun, stargazing, sunrise hiking, dan cooking together. Semua kegiatan ini bisa diakomodasi oleh event organizer profesional.</p>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>⛺ Ingin camping outbound tanpa ribet?</strong><br>
          Serahkan semuanya pada kami! Dari tenda, peralatan camping, makanan, hingga program kegiatan — kami handle semua. Hubungi kami via WhatsApp!
        </p>
      `
    },
    5: {
      title: '15 Ide Permainan Outbound Seru untuk Team Building yang Tidak Membosankan',
      category: 'Games',
      date: '10 Februari 2026',
      image: 'https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=900&q=80',
      content: `
        <h2>15 Ide Permainan Outbound Seru untuk Team Building</h2>
        <p><em>Dipublikasikan: 10 Februari 2026 | Kategori: Games | Waktu baca: 10 menit</em></p>
        <img src="https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=900&q=80" alt="Permainan outbound seru" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Bosan dengan permainan outbound yang itu-itu saja? Berikut 15 ide permainan seru yang akan membuat peserta antusias:</p>

        <h3>Games Komunikasi</h3>
        <ol>
          <li><strong>Blind Maze:</strong> Satu anggota ditutup matanya dan harus melewati rintangan hanya dengan panduan verbal dari tim.</li>
          <li><strong>Human Knot:</strong> Seluruh tim membentuk lingkaran, saling pegang tangan menyilang, lalu harus melepaskan tanpa melepas genggaman.</li>
          <li><strong>Pipeline:</strong> Memindahkan bola dari titik A ke B menggunakan pipa-pipa pendek yang dipegang masing-masing peserta.</li>
        </ol>

        <h3>Games Problem Solving</h3>
        <ol start="4">
          <li><strong>Egg Drop Challenge:</strong> Tim harus membuat pelindung telur dari bahan terbatas agar telur tidak pecah saat dijatuhkan dari ketinggian.</li>
          <li><strong>Bridge Building:</strong> Membangun jembatan dari stik es krim yang harus bisa menahan beban tertentu.</li>
          <li><strong>Escape Room Outdoor:</strong> Memecahkan serangkaian teka-teki di alam terbuka dalam waktu terbatas.</li>
        </ol>

        <h3>Games Fisik & Adventure</h3>
        <ol start="7">
          <li><strong>Flying Fox:</strong> Meluncur dari ketinggian menggunakan tali baja — pemacu adrenalin!</li>
          <li><strong>Spider Web:</strong> Tim harus melewati jaring tali tanpa menyentuhnya, membutuhkan kerja sama dan strategi.</li>
          <li><strong>Relay Obstacle Course:</strong> Lintasan rintangan estafet dengan berbagai tantangan fisik.</li>
          <li><strong>Tug of War:</strong> Permainan klasik tarik tambang yang selalu seru dan penuh semangat.</li>
        </ol>

        <h3>Games Kreatif</h3>
        <ol start="11">
          <li><strong>Raft Building:</strong> Membuat rakit dari drum dan bambu, lalu ber-lomba di air.</li>
          <li><strong>Camp Cooking Competition:</strong> Lomba masak di alam terbuka dengan bahan dan alat terbatas.</li>
          <li><strong>Photo Hunt:</strong> Berburu foto sesuai clue yang diberikan di area outbound.</li>
          <li><strong>Drama Improv:</strong> Pentas drama dadakan dengan tema yang ditentukan secara acak.</li>
          <li><strong>Treasure Hunt:</strong> Pencarian harta karun dengan petunjuk-petunjuk yang menantang di area hutan.</li>
        </ol>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>🎮 Mau coba games seru di atas?</strong><br>
          Hubungi kami untuk konsultasi gratis! Kami bisa mix & match games sesuai tujuan, jumlah peserta, dan durasi kegiatan Anda.
        </p>
      `
    },
    6: {
      title: 'Mengapa Family Gathering di Batu Malang Menjadi Pilihan Favorit Perusahaan?',
      category: 'Family',
      date: '08 Februari 2026',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80',
      content: `
        <h2>Mengapa Family Gathering di Batu Malang Menjadi Pilihan Favorit Perusahaan?</h2>
        <p><em>Dipublikasikan: 08 Februari 2026 | Kategori: Family | Waktu baca: 6 menit</em></p>
        <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80" alt="Family gathering di Batu Malang" style="width:100%; border-radius:12px; margin: 1.5rem 0;" loading="lazy">

        <p>Batu Malang telah menjadi destinasi favorit untuk family gathering perusahaan. Apa yang membuat kota kecil di dataran tinggi ini begitu istimewa?</p>

        <h3>1. Lokasi Strategis dan Mudah Dijangkau</h3>
        <p>Batu berjarak hanya 90 km dari Surabaya dan 20 km dari Malang. Akses jalannya bagus dan bisa ditempuh dalam 2-3 jam perjalanan dari Surabaya. Tersedia banyak pilihan transportasi mulai dari bus, minibus, hingga kendaraan pribadi.</p>

        <h3>2. Udara Sejuk dan Pemandangan Indah</h3>
        <p>Dengan ketinggian 700-1.700 mdpl, suhu udara di Batu berkisar 15-25°C — sangat sejuk dan nyaman untuk aktivitas outdoor. Pemandangan pegunungan, sawah terasering, dan kebun apel menjadi latar belakang gathering yang indah.</p>

        <h3>3. Banyak Pilihan Wisata untuk Keluarga</h3>
        <p>Sebelum atau setelah family gathering, keluarga karyawan bisa mengunjungi:</p>
        <ul>
          <li>Jatim Park 1, 2, dan 3</li>
          <li>Museum Angkut</li>
          <li>Batu Night Spectacular (BNS)</li>
          <li>Predator Fun Park</li>
          <li>Selecta Recreation Park</li>
          <li>Wisata petik apel dan strawberry</li>
        </ul>

        <h3>4. Kegiatan yang Cocok untuk Semua Usia</h3>
        <p>Family gathering berbeda dengan corporate outbound biasa. Kami merancang program yang bisa dinikmati oleh anak-anak, remaja, dewasa, bahkan lansia. Mulai dari games ringan, lomba-lomba seru, hingga kegiatan edukatif alam.</p>

        <h3>5. Akomodasi dan Kuliner yang Beragam</h3>
        <p>Batu memiliki banyak pilihan hotel dan villa dengan harga bervariasi. Kulinernya juga kaya, dari apel malang, bakso, sate kelinci, hingga olahan susu sapi segar dari KUD Batu.</p>

        <h3>Tips Mengadakan Family Gathering di Batu</h3>
        <ul>
          <li>Rencanakan minimal 1 bulan sebelumnya</li>
          <li>Pastikan ada kegiatan khusus untuk anak-anak</li>
          <li>Sediakan doorprize dan hadiah menarik</li>
          <li>Pilih venue yang ada playground atau area bermain</li>
          <li>Gunakan EO profesional agar acara berjalan lancar</li>
        </ul>

        <p style="margin-top: 2rem; padding: 1.5rem; background: rgba(27,94,32,0.1); border-radius: 12px;">
          <strong>👨‍👩‍👧‍👦 Rencanakan family gathering Anda!</strong><br>
          Kami bantu dari A-Z: venue hunting, program games, katering, akomodasi, hingga transportasi. Konsultasi gratis sekarang!
        </p>
      `
    }
  };

  // Blog read more click handler
  const readMoreLinks = document.querySelectorAll('.read-more[data-blog]');
  readMoreLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const blogId = link.getAttribute('data-blog');
      const blog = blogData[blogId];

      if (blog && blogDetailModal && blogDetailContent) {
        blogDetailContent.innerHTML = blog.content;
        blogDetailModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        blogDetailModal.scrollTop = 0;
      }
    });
  });

  // Blog detail close
  if (blogDetailClose) {
    blogDetailClose.addEventListener('click', () => {
      blogDetailModal.style.display = 'none';
      document.body.style.overflow = '';
    });
  }

  if (blogDetailModal) {
    blogDetailModal.addEventListener('click', (e) => {
      if (e.target === blogDetailModal) {
        blogDetailModal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  // ============================================================
  // 9. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // 10. LAZY LOAD IMAGES (native + fallback)
  // ============================================================
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading, nothing else needed
  } else {
    // Fallback for older browsers
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // trigger load
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ============================================================
  // 11. PREVENT HORIZONTAL SCROLL (safety net)
  // ============================================================
  const preventHorizontalScroll = () => {
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';
  };
  preventHorizontalScroll();
  window.addEventListener('resize', preventHorizontalScroll, { passive: true });

  // ============================================================
  // 12. PERFORMANCE: Debounce scroll events
  // ============================================================
  // Already using passive listeners above for performance

  console.log('✅ EO Outbound Batu Adventure - All scripts loaded successfully');
});
