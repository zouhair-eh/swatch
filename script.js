/* ═══════════════════════════════════════════════
   SOUYOU — Landing Page JavaScript
   Animations, Translation, WhatsApp Form
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Loading Screen ──
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    if (loader && !loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
    }
  };
  window.addEventListener('load', hideLoader);
  setTimeout(hideLoader, 1500); // 1.5s fallback max

  // ── Navbar Scroll Effect ──
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ── Mobile Menu Toggle ──
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ── Hero Slider ──
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(index);
      startSlideshow();
    });
  });

  startSlideshow();

  // ── Scroll Reveal Animation ──
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Staggered card animations ──
  const cards = document.querySelectorAll('.product-card, .feature-card');
  const cardObserver = new IntersectionObserver((entries) => {
    let delayCount = 0;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, delayCount * 150);
        delayCount++;
        cardObserver.unobserve(card);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
    cardObserver.observe(card);
  });

  // ── Default Product Images data ──
  let isDefaultImage = false;
  const productImages = {
    watch: {
      src: 'watches/WhatsApp Image 2026-06-29 at 11.29.22.jpeg',
      nameFr: 'Montres de Luxe (Par défaut)',
      nameAr: 'ساعات فاخرة (افتراضي)'
    },
    wallet: {
      src: 'bzatem/WhatsApp Image 2026-06-29 at 11.31.13.jpeg',
      nameFr: 'Portefeuilles Élégants (Par défaut)',
      nameAr: 'محافظ أنيقة (افتراضي)'
    },
    bag: {
      src: 'sack/WhatsApp Image 2026-06-29 at 11.32.15.jpeg',
      nameFr: 'Sacs Haute Couture (Par défaut)',
      nameAr: 'حقائب راقية (افتراضي)'
    }
  };

  function updateDefaultProductImage(product) {
    if (fileInput && fileInput.files && fileInput.files.length > 0) {
      return; // Do not override custom file uploads
    }
    const info = productImages[product];
    if (info && filePreviewImg && filePreviewName && filePreview && fileUploadArea) {
      filePreviewImg.src = info.src;
      filePreviewName.textContent = currentLang === 'ar' ? info.nameAr : info.nameFr;
      filePreview.classList.add('active');
      fileUploadArea.style.display = 'none';
      isDefaultImage = true;
    } else {
      clearImagePreview();
    }
  }

  function clearImagePreview() {
    if (fileInput) fileInput.value = '';
    if (filePreview) filePreview.classList.remove('active');
    if (fileUploadArea) fileUploadArea.style.display = 'block';
    isDefaultImage = false;
  }

  // ── File Upload ──
  const fileInput = document.getElementById('articleImage');
  const fileUploadArea = document.getElementById('fileUploadArea');
  const filePreview = document.getElementById('filePreview');
  const filePreviewImg = document.getElementById('filePreviewImg');
  const filePreviewName = document.getElementById('filePreviewName');
  const fileRemoveBtn = document.getElementById('fileRemove');

  if (fileInput) {
    fileInput.addEventListener('change', handleFileSelect);

    fileUploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      fileUploadArea.classList.add('dragover');
    });

    fileUploadArea.addEventListener('dragleave', () => {
      fileUploadArea.classList.remove('dragover');
    });

    fileUploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      fileUploadArea.classList.remove('dragover');
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        handleFileSelect();
      }
    });

    fileRemoveBtn.addEventListener('click', () => {
      clearImagePreview();
    });
  }

  const productSelect = document.getElementById('productSelect');
  if (productSelect) {
    productSelect.addEventListener('change', function () {
      updateDefaultProductImage(this.value);
    });
  }

  function handleFileSelect() {
    const file = fileInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        filePreviewImg.src = e.target.result;
        filePreviewName.textContent = file.name;
        filePreview.classList.add('active');
        fileUploadArea.style.display = 'none';
        isDefaultImage = false;
      };
      reader.readAsDataURL(file);
    }
  }

  // ── WhatsApp Form Submission ──
  const orderForm = document.getElementById('orderForm');

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nom = document.getElementById('fullName').value.trim();
    const productSelect = document.getElementById('productSelect');
    const productVal = productSelect ? productSelect.value : '';
    const ville = document.getElementById('city').value.trim();
    const adresse = document.getElementById('address').value.trim();
    const tel = document.getElementById('phone').value.trim();

    const isArabic = currentLang === 'ar';

    if (!nom || !productVal || !ville || !adresse || !tel) {
      showNotification(
        isArabic
          ? 'يرجى ملء جميع الحقول'
          : 'Veuillez remplir tous les champs',
        'error'
      );
      return;
    }

    // Moroccan phone number validation regex
    const phoneRegex = /^(?:\+212|00212|0)[5-7]\d{8}$/;
    if (!phoneRegex.test(tel)) {
      showNotification(
        isArabic
          ? 'يرجى إدخال رقم هاتف مغربي صحيح (مثال: 0612345678)'
          : 'Veuillez entrer un numéro de téléphone marocain valide (Ex: 0612345678)',
        'error'
      );
      return;
    }

    let productText = '';
    if (productVal === 'watch') {
      productText = isArabic ? 'ساعة فاخرة' : 'Montre de Luxe';
    } else if (productVal === 'wallet') {
      productText = isArabic ? 'محفظة أنيقة' : 'Portefeuille Élégant';
    } else if (productVal === 'bag') {
      productText = isArabic ? 'حقيبة راقية' : 'Sac Haute Couture';
    }

    const fileSelected = fileInput && fileInput.files && fileInput.files[0];

    let message;
    if (isArabic) {
      message = `🛍️ *طلب جديد — SOUYOU*\n\n` +
        `📦 *المنتج:* ${productText}\n` +
        `👤 *الاسم الكامل:* ${nom}\n` +
        `🏙️ *المدينة:* ${ville}\n` +
        `📍 *العنوان:* ${adresse}\n` +
        `📞 *الهاتف:* ${tel}`;
      if (fileSelected) {
        message += `\n\n⚠️ *ملاحظة:* يرجى إرسال صورة المنتج التي قمت بإرفاقها يدويًا في هذه المحادثة.`;
      }
    } else {
      message = `🛍️ *Nouvelle Commande — SOUYOU*\n\n` +
        `📦 *Produit :* ${productText}\n` +
        `👤 *Nom complet :* ${nom}\n` +
        `🏙️ *Ville :* ${ville}\n` +
        `📍 *Adresse :* ${adresse}\n` +
        `📞 *Téléphone :* ${tel}`;
      if (fileSelected) {
        message += `\n\n⚠️ *Note :* Veuillez envoyer manuellement la photo de l'article que vous avez jointe dans cette discussion.`;
      }
    }

    const phoneNumber = '212684929664';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    if (fileSelected) {
      showNotification(
        isArabic
          ? 'يرجى إرسال الصورة يدويًا في واتساب بعد فتح المحادثة'
          : 'Veuillez envoyer l\'image manuellement sur WhatsApp',
        'success'
      );
    } else {
      showNotification(
        isArabic
          ? 'جاري فتح واتساب...'
          : 'Ouverture de WhatsApp...',
        'success'
      );
    }
  });

  // ── Notification System ──
  function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()">✕</button>
    `;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 2rem;
      z-index: 10001;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 1rem;
      font-family: var(--font-body);
      font-size: 0.9rem;
      animation: slideInRight 0.4s ease forwards;
      background: ${type === 'success' ? 'rgba(37, 211, 102, 0.15)' : 'rgba(231, 76, 60, 0.15)'};
      border: 1px solid ${type === 'success' ? 'rgba(37, 211, 102, 0.3)' : 'rgba(231, 76, 60, 0.3)'};
      color: ${type === 'success' ? '#25D366' : '#e74c3c'};
      backdrop-filter: blur(10px);
    `;
    notification.querySelector('button').style.cssText = `
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
      font-size: 1rem;
    `;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 4000);
  }

  // ── Add animation keyframe for notification ──
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(100px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(styleSheet);

  // ══════════════════════════════════════
  // TRANSLATION SYSTEM (FR ↔ AR)
  // ══════════════════════════════════════

  let currentLang = 'fr';

  const translations = {
    fr: {
      // Nav
      navHome: 'Accueil',
      navProducts: 'Produits',
      navGallery: 'Galerie',
      navOrder: 'Commander',
      navContact: 'Contact',
      btnTranslate: 'العربية',

      // Hero
      heroBadge: 'Collection Exclusive 2025',
      heroTitle1: 'L\'Élégance',
      heroTitle2: 'Redéfinie',
      heroSubtitle: 'Découvrez notre sélection exclusive de montres, portefeuilles et sacs de luxe. Chaque pièce est choisie avec soin pour sublimer votre style.',
      heroBtnOrder: 'Commander Maintenant',
      heroBtnDiscover: 'Découvrir',

      // Marquee
      marquee1: 'Livraison Rapide',
      marquee2: 'Qualité Premium',
      marquee3: 'Paiement à la Livraison',
      marquee4: 'Service Client 24/7',
      marquee5: 'Satisfaction Garantie',

      // Products
      productsLabel: 'Nos Collections',
      productsTitle1: 'Des Pièces',
      productsTitle2: 'Exceptionnelles',
      cat1: 'Montres',
      cat2: 'Portefeuilles',
      cat3: 'Sacs',
      prod1Name: 'Montres de Luxe',
      prod1Desc: 'Mouvements précis et finitions impeccables pour un style incomparable.',
      prod2Name: 'Portefeuilles Élégants',
      prod2Desc: 'Cuir premium et design raffiné pour un quotidien luxueux.',
      prod3Name: 'Sacs Haute Couture',
      prod3Desc: 'Des sacs qui allient style, qualité et fonctionnalité.',
      cardAction: 'Commander',

      // Features
      featuresLabel: 'Pourquoi SOUYOU',
      featuresTitle1: 'L\'Excellence',
      featuresTitle2: 'à Votre Service',
      feat1Title: 'Qualité Premium',
      feat1Desc: 'Chaque produit est sélectionné avec le plus grand soin pour garantir une qualité irréprochable.',
      feat2Title: 'Livraison Rapide',
      feat2Desc: 'Recevez votre commande dans les plus brefs délais, partout au Maroc.',
      feat3Title: 'Paiement à la Livraison',
      feat3Desc: 'Payez uniquement à la réception de votre commande. Aucun risque.',
      feat4Title: 'Service Client',
      feat4Desc: 'Notre équipe est disponible 24/7 pour répondre à toutes vos questions.',

      // Gallery
      galleryLabel: 'Galerie',
      galleryTitle1: 'Nos Plus',
      galleryTitle2: 'Belles Pièces',

      // Order
      orderLabel: 'Passer Commande',
      orderTitle1: 'Votre Prochaine',
      orderTitle2: 'Acquisition',
      labelName: 'Nom Complet',
      labelCity: 'Ville',
      labelAddress: 'Adresse',
      labelPhone: 'Téléphone',
      labelPhoto: 'Photo de l\'article',
      labelProduct: 'Article souhaité',
      placeholderName: 'Votre nom complet',
      placeholderCity: 'Votre ville',
      placeholderAddress: 'Votre adresse complète',
      placeholderPhone: 'Ex: 0612345678',
      placeholderProduct: 'Choisissez un article',
      fileUploadText1: 'Cliquez ou glissez',
      fileUploadText2: 'la photo de l\'article souhaité',
      btnSubmit: 'Envoyer via WhatsApp',

      // Instagram
      instaHandle: '@souyou_box',
      instaDesc: 'Suivez-nous sur Instagram pour découvrir nos dernières collections et offres exclusives.',
      btnInsta: 'Suivre sur Instagram',

      // Footer
      footerText: '© 2025 SOUYOU. Tous droits réservés.',
    },
    ar: {
      // Nav
      navHome: 'الرئيسية',
      navProducts: 'المنتجات',
      navGallery: 'المعرض',
      navOrder: 'اطلب الآن',
      navContact: 'اتصل بنا',
      btnTranslate: 'Français',

      // Hero
      heroBadge: 'مجموعة حصرية 2025',
      heroTitle1: 'الأناقة',
      heroTitle2: 'المُعاد تعريفها',
      heroSubtitle: 'اكتشف مجموعتنا الحصرية من الساعات والمحافظ والحقائب الفاخرة. كل قطعة مختارة بعناية لتعزيز أناقتك.',
      heroBtnOrder: 'اطلب الآن',
      heroBtnDiscover: 'اكتشف',

      // Marquee
      marquee1: 'توصيل سريع',
      marquee2: 'جودة عالية',
      marquee3: 'الدفع عند الاستلام',
      marquee4: 'خدمة عملاء 24/7',
      marquee5: 'رضا مضمون',

      // Products
      productsLabel: 'مجموعاتنا',
      productsTitle1: 'قطع',
      productsTitle2: 'استثنائية',
      cat1: 'ساعات',
      cat2: 'محافظ',
      cat3: 'حقائب',
      prod1Name: 'ساعات فاخرة',
      prod1Desc: 'حركات دقيقة وتشطيبات لا تشوبها شائبة لأسلوب لا مثيل له.',
      prod2Name: 'محافظ أنيقة',
      prod2Desc: 'جلد فاخر وتصميم راقٍ ليوم فاخر.',
      prod3Name: 'حقائب راقية',
      prod3Desc: 'حقائب تجمع بين الأناقة والجودة والوظائف.',
      cardAction: 'اطلب الآن',

      // Features
      featuresLabel: 'لماذا SOUYOU',
      featuresTitle1: 'التميز',
      featuresTitle2: 'في خدمتك',
      feat1Title: 'جودة ممتازة',
      feat1Desc: 'كل منتج يتم اختياره بعناية فائقة لضمان جودة لا تشوبها شائبة.',
      feat2Title: 'توصيل سريع',
      feat2Desc: 'استلم طلبك في أقرب وقت ممكن، في جميع أنحاء المغرب.',
      feat3Title: 'الدفع عند الاستلام',
      feat3Desc: 'ادفع فقط عند استلام طلبك. بدون أي مخاطر.',
      feat4Title: 'خدمة العملاء',
      feat4Desc: 'فريقنا متاح على مدار الساعة للإجابة على جميع أسئلتك.',

      // Gallery
      galleryLabel: 'المعرض',
      galleryTitle1: 'أجمل',
      galleryTitle2: 'قطعنا',

      // Order
      orderLabel: 'اطلب الآن',
      orderTitle1: 'اقتناؤك',
      orderTitle2: 'القادم',
      labelName: 'الاسم الكامل',
      labelCity: 'المدينة',
      labelAddress: 'العنوان',
      labelPhone: 'الهاتف',
      labelPhoto: 'صورة المنتج',
      labelProduct: 'المنتج المطلوب',
      placeholderName: 'اسمك الكامل',
      placeholderCity: 'مدينتك',
      placeholderAddress: 'عنوانك الكامل',
      placeholderPhone: 'مثال: 0612345678',
      placeholderProduct: 'اختر المنتج',
      fileUploadText1: 'انقر أو اسحب',
      fileUploadText2: 'صورة المنتج المطلوب',
      btnSubmit: 'إرسال عبر واتساب',

      // Instagram
      instaHandle: '@souyou_box',
      instaDesc: 'تابعنا على إنستغرام لاكتشاف أحدث مجموعاتنا وعروضنا الحصرية.',
      btnInsta: 'تابعنا على إنستغرام',

      // Footer
      footerText: '© 2025 SOUYOU. جميع الحقوق محفوظة.',
    }
  };

  const btnTranslate = document.getElementById('btnTranslate');
  const btnTranslateText = document.getElementById('btnTranslateText');

  btnTranslate.addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'ar' : 'fr';
    applyTranslation(currentLang);
  });

  function applyTranslation(lang) {
    const t = translations[lang];

    // RTL toggle
    if (lang === 'ar') {
      document.body.classList.add('rtl');
    } else {
      document.body.classList.remove('rtl');
    }

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    // Update translate button text
    btnTranslateText.textContent = t.btnTranslate;

    // Update default image text if active
    if (isDefaultImage && productSelect) {
      const product = productSelect.value;
      const info = productImages[product];
      if (info) {
        filePreviewName.textContent = lang === 'ar' ? info.nameAr : info.nameFr;
      }
    }
  }

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ── Product card "Commander" click → scroll to form & pre-fill selection ──
  document.querySelectorAll('.product-card-action').forEach(action => {
    action.addEventListener('click', function (e) {
      e.preventDefault();
      const product = this.getAttribute('data-product');
      const selectEl = document.getElementById('productSelect');
      if (selectEl && product) {
        selectEl.value = product;
        updateDefaultProductImage(product);
      }
      document.getElementById('order').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

});
