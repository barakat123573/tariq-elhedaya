/* ═══════════════════════════════════════════
   أكاديمية طريق الهداية — script.js
═══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

/* ─── APP STATE ─────────────────────────── */
const state = {
  selectedPackage: null,   // 1 | 2 | 3
  selectedLevel:   null,   // null | '2a' | '2b'
  menuOpen:        false,
};

/* ─── PACKAGE DATA ──────────────────────── */
const PKG_DATA = {
  1: {
    icon: '📖',
    eyebrow: 'الباقة الأولى',
    title: 'ختمة التلاوة والتفسير الميسر',
    desc: `هنختم القرآن كامل تلاوةً معاك آية آية، ومع كل صفحة هنفهم معناها بتفسير سهل وبسيط يثبت في قلبك.\n\nابدأ رحلة الختمة.. وكل حرف بحسنة والحسنة بعشر أمثالها ❤️`,
    registerLabel: 'ختمة التلاوة والتفسير الميسر',
  },
  2: {
    icon: '🌙',
    eyebrow: 'الباقة الثانية',
    title: 'حفظ القرآن + التفسير الميسر',
    registerLabel: 'حفظ القرآن مع التفسير الميسر',
    levelA: {
      icon: '📚',
      title: 'تصحيح التلاوة + الحفظ',
      btnLabel: 'محتاج أحسن قراءتي الأول',
      desc: 'هنبدأ معاك بـ ٥ حصص تصحيح تلاوة ثم رحلة حفظ مناسبة لك مع تفسير ميسر لكل آية.',
      registerLabel: 'تصحيح التلاوة ثم الحفظ - الباقة الثانية',
    },
    levelB: {
      icon: '🚀',
      title: 'ابدأ الحفظ مباشرة',
      btnLabel: 'قراءتي كويسة وعايز أبدأ حفظ',
      desc: 'هنبدأ الحفظ مع تصحيح التلاوة أولًا بأول وتفسير يساعدك على فهم القرآن وتثبيت حفظه.',
      registerLabel: 'الحفظ مباشرة - الباقة الثانية',
    },
  },
  3: {
    icon: '⭐',
    eyebrow: 'الباقة الثالثة — أعلى مستوى',
    title: 'باقة المتقن',
    desc: `هنا ليس فقط حفظ وتجويد، بل فهم عميق لكتاب الله، مع دراسة التفسير الكامل وأسباب النزول والأحاديث المرتبطة بالآيات.\n\nهذه رحلة أهل القرآن بإتقان وتميز.`,
    registerLabel: 'الحفظ المتقن والتفسير الشامل',
  },
};

/* ─── WHATSAPP NUMBER ──────────────────── */
const WA_NUMBER = '201040907795';

/* ═══════════════════════════════════════════
   LOADER
═══════════════════════════════════════════ */
function initLoader() {
  const loader    = document.getElementById('loader');
  const content   = loader.querySelector('.loader-content');
  const barFill   = document.getElementById('loader-bar-fill');
  const main      = document.getElementById('main-content');
  const header    = document.getElementById('header');

  main.style.opacity   = '0';
  header.style.opacity = '0';

  const tl = gsap.timeline();

  tl
    .to(content, { opacity: 1, duration: 0.6, ease: 'power2.out' })
    .from('.loader-logo-wrap', { scale: 0.6, opacity: 0, duration: 0.9, ease: 'back.out(1.8)' }, '-=0.3')
    .from('.loader-title', { y: 20, opacity: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .from('.loader-sub',   { y: 15, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4')
    .to(barFill, { width: '100%', duration: 1.4, ease: 'power1.inOut' }, '-=0.2')
    .to('.loader-logo-wrap', {
        boxShadow: '0 0 80px rgba(212,175,55,0.55)',
        duration: 0.6,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut'
      }, '-=0.6')
    .to(loader, {
        clipPath: 'ellipse(0% 0% at 50% 50%)',
        duration: 1.0,
        ease: 'expo.inOut',
        delay: 0.3,
      })
    .to(loader, { display: 'none', duration: 0 })
    .to(header, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.5')
    .to(main,   { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.4');

  tl.call(initHeroAnimations, null, '-=0.2');
  tl.call(initScrollAnimations);
}

/* ═══════════════════════════════════════════
   HERO ANIMATIONS
═══════════════════════════════════════════ */
function initHeroAnimations() {
  const tl = gsap.timeline();

  tl
    .from('#hero-verse-card', {
        opacity: 0, y: 60, scale: 0.93,
        duration: 1.1, ease: 'expo.out',
      })
    .from('.quran-verse', {
        opacity: 0, y: 20,
        duration: 0.8, ease: 'power2.out',
      }, '-=0.5')
    .from('.quran-card-label, .quran-card-ref', {
        opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
      }, '-=0.4')
    .from('#hero-text .hero-headline', {
        opacity: 0, y: 40,
        duration: 0.9, ease: 'power3.out',
      }, '-=0.5')
    .from('#hero-text .hero-sub', {
        opacity: 0, y: 25,
        duration: 0.7, ease: 'power2.out',
      }, '-=0.5')
    .from('#hero-text .btn-gold', {
        opacity: 0, y: 20, scale: 0.92,
        duration: 0.7, ease: 'back.out(1.5)',
      }, '-=0.4')
    .from('.hero-scroll-hint', {
        opacity: 0, duration: 0.6,
      }, '-=0.2');

  /* floating verse card */
  gsap.to('#hero-verse-card', {
    y: -12,
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.5,
  });
}

/* ═══════════════════════════════════════════
   SCROLL ANIMATIONS
═══════════════════════════════════════════ */
function initScrollAnimations() {

  /* generic reveal-up */
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.85, ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      }
    });
  });

  /* package cards stagger */
  gsap.utils.toArray('.reveal-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, scale: 1,
      duration: 0.85, ease: 'power3.out',
      delay: i * 0.1,
      scrollTrigger: {
        trigger: '#packages-grid',
        start: 'top 85%',
        once: true,
      }
    });
  });

  /* header scroll state */
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, { passive: true });
}

/* ═══════════════════════════════════════════
   HAMBURGER MENU
═══════════════════════════════════════════ */
function initMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('slide-menu');
  const overlay   = document.getElementById('menu-overlay');
  const closeBtn  = document.getElementById('menu-close');
  const items     = menu.querySelectorAll('.menu-list li');

  function openMenu() {
    state.menuOpen = true;
    menu.style.display = 'flex';
    overlay.classList.add('active');

    gsap.timeline()
      .to(menu, { x: 0, duration: 0.45, ease: 'power3.out' })
      .to(items, {
          opacity: 1, x: 0,
          duration: 0.4, ease: 'power2.out',
          stagger: 0.07,
        }, '-=0.2');
  }

  function closeMenu() {
    state.menuOpen = false;
    overlay.classList.remove('active');

    gsap.timeline()
      .to(items, { opacity: 0, x: -10, duration: 0.2, stagger: 0.04 })
      .to(menu, {
          x: '-100%',
          duration: 0.4,
          ease: 'power3.in',
          onComplete: () => { menu.style.display = ''; }
        }, '-=0.1');
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  /* init menu position */
  gsap.set(menu, { x: '-100%' });
  gsap.set(items, { opacity: 0, x: -20 });

  /* menu link navigation */
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = link.dataset.scrollLink;
      closeMenu();
      setTimeout(() => scrollToSection(target), 400);
    });
  });
}

/* ═══════════════════════════════════════════
   SCROLL TO SECTION
═══════════════════════════════════════════ */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === 'hero' ? 0 : 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ─── Data buttons (smooth) ─────────────── */
document.querySelectorAll('[data-scroll-link]').forEach(btn => {
  btn.addEventListener('click', () => {
    scrollToSection(btn.dataset.scrollLink);
  });
});

/* ═══════════════════════════════════════════
   PACKAGE CARDS CLICK
═══════════════════════════════════════════ */
function initPackageCards() {
  document.querySelectorAll('.pkg-card').forEach(card => {
    card.addEventListener('click', () => {
      const pkgNum = parseInt(card.dataset.pkg);
      openPackageDetail(pkgNum);
    });
    card.querySelector('.btn-pkg').addEventListener('click', e => {
      e.stopPropagation();
      const pkgNum = parseInt(card.dataset.pkg);
      openPackageDetail(pkgNum);
    });
  });
}

/* ═══════════════════════════════════════════
   SPA — PACKAGE DETAIL
═══════════════════════════════════════════ */
function openPackageDetail(pkgNum) {
  state.selectedPackage = pkgNum;
  state.selectedLevel   = null;

  const detailSection = document.getElementById('pkg-detail');
  const content       = document.getElementById('pkg-detail-content');

  /* build content */
  if (pkgNum === 2) {
    content.innerHTML = buildPkg2LevelSelect();
  } else {
    content.innerHTML = buildPkgSimple(pkgNum);
  }

  /* show section */
  detailSection.style.display = '';

  /* animate out packages, in detail */
  const pkgSection = document.getElementById('packages');

  gsap.timeline()
    .to(pkgSection, { opacity: 0, y: -30, duration: 0.4, ease: 'power2.in',
        onComplete: () => {
          pkgSection.style.display = 'none';
          pkgSection.style.opacity = '';
          pkgSection.style.transform = '';
        }})
    .from(detailSection, { opacity: 0, y: 40, duration: 0.6, ease: 'power3.out' }, '-=0.05')
    .from('#pkg-detail-content > *', {
        opacity: 0, y: 20,
        stagger: 0.09,
        duration: 0.55,
        ease: 'power2.out',
      }, '-=0.35');

  scrollToSection('pkg-detail');
  attachDetailListeners();
}

function buildPkgSimple(pkgNum) {
  const d = PKG_DATA[pkgNum];
  const descHtml = d.desc.replace(/\n/g, '<br/>');
  return `
    <div class="pkg-detail-header">
      <span class="pkg-detail-eyebrow">${d.eyebrow}</span>
      <div class="pkg-detail-icon">${d.icon}</div>
      <h2 class="pkg-detail-title">${d.title}</h2>
    </div>
    <p class="pkg-detail-desc">${descHtml}</p>
    <div class="pkg-detail-actions">
      <button class="btn-gold" id="detail-register-btn">تسجيل</button>
      <button class="btn-back" id="detail-back-btn">← عودة للباقات</button>
    </div>
  `;
}

function buildPkg2LevelSelect() {
  const d = PKG_DATA[2];
  return `
    <div class="pkg-detail-header">
      <span class="pkg-detail-eyebrow">${d.eyebrow}</span>
      <div class="pkg-detail-icon">${d.icon}</div>
      <h2 class="pkg-detail-title">${d.title}</h2>
    </div>
    <p class="level-select-title">اختر مستواك عشان نبدأ صح</p>
    <div class="level-cards">
      <div class="level-card" data-level="a">
        <div class="level-card-icon">${d.levelA.icon}</div>
        <div class="level-card-title">${d.levelA.btnLabel}</div>
        <div class="level-card-sub">تصحيح التلاوة أولاً ثم الحفظ</div>
      </div>
      <div class="level-card" data-level="b">
        <div class="level-card-icon">${d.levelB.icon}</div>
        <div class="level-card-title">${d.levelB.btnLabel}</div>
        <div class="level-card-sub">ابدأ الحفظ مباشرة</div>
      </div>
    </div>
    <button class="btn-back" id="detail-back-btn">← عودة للباقات</button>
  `;
}

function buildPkg2LevelDetail(level) {
  const d = level === 'a' ? PKG_DATA[2].levelA : PKG_DATA[2].levelB;
  return `
    <div class="pkg-detail-header">
      <span class="pkg-detail-eyebrow">الباقة الثانية</span>
      <div class="pkg-detail-icon">${d.icon}</div>
      <h2 class="pkg-detail-title">${d.title}</h2>
    </div>
    <div class="level-detail-content">
      <p class="level-detail-desc">${d.desc}</p>
    </div>
    <div class="pkg-detail-actions">
      <button class="btn-gold" id="detail-register-btn">تسجيل</button>
      <button class="btn-back" id="detail-level-back-btn">← اختيار المستوى</button>
      <button class="btn-back" id="detail-back-btn">← عودة للباقات</button>
    </div>
  `;
}

function attachDetailListeners() {
  const content = document.getElementById('pkg-detail-content');

  /* back to packages */
  const backBtn = content.querySelector('#detail-back-btn');
  if (backBtn) backBtn.addEventListener('click', closePackageDetail);

  /* level select (pkg 2) */
  content.querySelectorAll('.level-card').forEach(card => {
    card.addEventListener('click', () => {
      const lv = card.dataset.level;
      state.selectedLevel = lv;
      animateContentChange(() => {
        content.innerHTML = buildPkg2LevelDetail(lv);
        attachDetailListeners();
      });
    });
  });

  /* level back (pkg 2) */
  const lvBackBtn = content.querySelector('#detail-level-back-btn');
  if (lvBackBtn) {
    lvBackBtn.addEventListener('click', () => {
      state.selectedLevel = null;
      animateContentChange(() => {
        content.innerHTML = buildPkg2LevelSelect();
        attachDetailListeners();
      });
    });
  }

  /* register */
  const regBtn = content.querySelector('#detail-register-btn');
  if (regBtn) {
    regBtn.addEventListener('click', () => {
      goToRegister();
    });
  }
}

function animateContentChange(callback) {
  const content = document.getElementById('pkg-detail-content');
  gsap.timeline()
    .to(content, { opacity: 0, y: -15, duration: 0.3, ease: 'power2.in',
        onComplete: callback })
    .from(content, { opacity: 0, y: 20, duration: 0.45, ease: 'power2.out' })
    .from('#pkg-detail-content > *', {
        opacity: 0, y: 15,
        stagger: 0.07, duration: 0.4, ease: 'power2.out',
      }, '-=0.3');
}

function closePackageDetail() {
  const detailSection = document.getElementById('pkg-detail');
  const pkgSection    = document.getElementById('packages');

  pkgSection.style.display = '';

  gsap.timeline()
    .to(detailSection, { opacity: 0, y: -20, duration: 0.35, ease: 'power2.in',
        onComplete: () => {
          detailSection.style.display = 'none';
          detailSection.style.opacity = '';
          detailSection.style.transform = '';
          state.selectedPackage = null;
          state.selectedLevel   = null;
          /* reset register */
          const selPkg = document.getElementById('register-selected-pkg');
          selPkg.style.display = 'none';
          selPkg.textContent   = '';
        }})
    .from(pkgSection, { opacity: 0, y: 30, duration: 0.5, ease: 'power3.out' });

  scrollToSection('packages');
}

/* ═══════════════════════════════════════════
   NAVIGATE TO REGISTER
═══════════════════════════════════════════ */
function goToRegister() {
  /* determine label */
  let label = '';
  if (state.selectedPackage === 2) {
    if (state.selectedLevel === 'a') label = PKG_DATA[2].levelA.registerLabel;
    else if (state.selectedLevel === 'b') label = PKG_DATA[2].levelB.registerLabel;
    else label = PKG_DATA[2].registerLabel;
  } else if (state.selectedPackage) {
    label = PKG_DATA[state.selectedPackage].registerLabel;
  }

  const selPkg = document.getElementById('register-selected-pkg');
  if (label) {
    selPkg.textContent   = `📦 الباقة المختارة: ${label}`;
    selPkg.style.display = 'block';
  }

  scrollToSection('register');

  /* pulse register card */
  gsap.fromTo('#register-card', {
    scale: 0.96, opacity: 0.6,
  }, {
    scale: 1, opacity: 1,
    duration: 0.55, ease: 'back.out(1.7)',
  });
}

/* ═══════════════════════════════════════════
   REGISTRATION & WHATSAPP
═══════════════════════════════════════════ */
function initRegistration() {
  document.getElementById('whatsapp-btn').addEventListener('click', () => {
    const nameInput  = document.getElementById('reg-name');
    const phoneInput = document.getElementById('reg-phone');
    const errName    = document.getElementById('err-name');
    const errPhone   = document.getElementById('err-phone');

    let valid = true;

    /* clear */
    nameInput.classList.remove('error');
    phoneInput.classList.remove('error');
    errName.textContent  = '';
    errPhone.textContent = '';

    const name  = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name) {
      valid = false;
      nameInput.classList.add('error');
      errName.textContent = 'من فضلك اكتب اسمك';
      shakeField(nameInput);
    }

    if (!phone || phone.length < 8) {
      valid = false;
      phoneInput.classList.add('error');
      errPhone.textContent = 'من فضلك اكتب رقم واتساب صحيح';
      shakeField(phoneInput);
    }

    if (!valid) return;

    /* build package label */
    let pkgLabel = 'لم يتم اختيار باقة';
    if (state.selectedPackage === 2) {
      if (state.selectedLevel === 'a') pkgLabel = PKG_DATA[2].levelA.registerLabel;
      else if (state.selectedLevel === 'b') pkgLabel = PKG_DATA[2].levelB.registerLabel;
      else pkgLabel = PKG_DATA[2].registerLabel;
    } else if (state.selectedPackage) {
      pkgLabel = PKG_DATA[state.selectedPackage].registerLabel;
    }

    /* format message */
    const msg = encodeURIComponent(
      `السلام عليكم ورحمة الله وبركاته 🌿\n\n` +
      `أريد التسجيل في أكاديمية طريق الهداية\n\n` +
      `الاسم: ${name}\n` +
      `رقم الواتساب: ${phone}\n` +
      `الباقة المختارة: ${pkgLabel}\n\n` +
      `جزاكم الله خيراً ❤️`
    );

    /* button feedback */
    const btn = document.getElementById('whatsapp-btn');
    btn.textContent = '✅ جارٍ الفتح...';
    btn.style.opacity = '0.8';
    setTimeout(() => {
      btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> تواصل معنا على واتساب`;
      btn.style.opacity = '1';
    }, 1500);

    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  });
}

function shakeField(el) {
  gsap.timeline()
    .to(el, { x: -8, duration: 0.07 })
    .to(el, { x:  8, duration: 0.07 })
    .to(el, { x: -5, duration: 0.07 })
    .to(el, { x:  5, duration: 0.07 })
    .to(el, { x:  0, duration: 0.07 });
}

/* ═══════════════════════════════════════════
   PACKAGE CARD FLOAT EFFECTS
═══════════════════════════════════════════ */
function initCardFloats() {
  document.querySelectorAll('.pkg-card').forEach((card, i) => {
    gsap.to(card, {
      y: -6,
      duration: 2.5 + i * 0.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: i * 0.5,
    });
  });
}

/* ═══════════════════════════════════════════
   HEADER LOGO CLICK
═══════════════════════════════════════════ */
document.querySelector('.header-logo').addEventListener('click', () => {
  scrollToSection('hero');
});

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initPackageCards();
  initRegistration();
  initLoader();

  /* card floats after reveal */
  ScrollTrigger.create({
    trigger: '#packages-grid',
    start: 'top 85%',
    once: true,
    onEnter: () => setTimeout(initCardFloats, 900),
  });
});