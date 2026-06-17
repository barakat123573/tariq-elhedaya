// ===== THEME =====
const html = document.documentElement;
const saved = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', saved);

// Create toggle stars
(function() {
  const container = document.getElementById('toggleStars');
  const positions = [[15,8],[22,14],[8,18],[30,6],[28,20]];
  positions.forEach(([l,t]) => {
    const s = document.createElement('div');
    s.className = 'toggle-star';
    s.style.cssText = `left:${l}px;top:${t}px`;
    container.appendChild(s);
  });
})();

document.getElementById('themeToggle').addEventListener('click', () => {
  const curr = html.getAttribute('data-theme');
  const next = curr === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initAnimations();
  }, 1800);
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('mobileOverlay');
function closeMenu() { hamburger.classList.remove('open'); mobileMenu.classList.remove('open'); overlay.classList.remove('open'); }
hamburger.addEventListener('click', () => { const open = !mobileMenu.classList.contains('open'); hamburger.classList.toggle('open', open); mobileMenu.classList.toggle('open', open); overlay.classList.toggle('open', open); });
overlay.addEventListener('click', closeMenu);
document.querySelectorAll('.menu-link').forEach(l => l.addEventListener('click', closeMenu));

// ===== PARTICLES =====
(function() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;bottom:-10px;animation-duration:${8+Math.random()*12}s;animation-delay:${Math.random()*8}s;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px`;
    container.appendChild(p);
  }
})();

// ===== STARS =====
(function() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 20; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${2+Math.random()*4}s;animation-delay:${Math.random()*5}s`;
    container.appendChild(s);
  }
})();

// ===== RIPPLE =====
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.cssText = `width:${size}px;height:${size}px;top:${e.clientY-rect.top-size/2}px;left:${e.clientX-rect.left-size/2}px`;
    this.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });
});

// ===== 3D CARD EFFECT =====
document.querySelectorAll('.prog-card-3d').forEach(card => {
  const inner = card.querySelector('.prog-card-inner');
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    inner.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => { inner.style.transform = 'rotateY(0) rotateX(0)'; });
});

// ===== MODAL DATA =====
const programs = {
  1: {
    num: 'البرنامج الأول',
    icon: '📜',
    title: 'ختمة التلاوة والتفسير الميسر',
    body: `<p>هنختم القرآن كامل تلاوة معاك آية آية، ومع كل صفحة هنفهم معناها بتفسير سهل وبسيط يثبت في قلبك.</p>
      <p><strong>ما ستحصل عليه في هذا البرنامج:</strong></p>
      <p>✦ ختمة كاملة للقرآن الكريم تلاوةً بصوتك</p>
      <p>✦ تفسير ميسر لكل صفحة تقرأها</p>
      <p>✦ تصحيح مستمر للمخارج والصفات</p>
      <p>✦ متابعة شخصية من معلم متخصص</p>
      <p class="modal-gold-text">ابدأ رحلة الختمة.. وكل حرف بحسنة والحسنة بعشر أمثالها ❤️</p>`,
    hasPath: false
  },
  2: {
    num: 'البرنامج الثاني',
    icon: '⭐',
    title: 'حفظ القرآن + التفسير الميسر',
    body: `<p><strong>اختر مستواك عشان نبدأ صح</strong></p>`,
    hasPath: true,
    paths: [
      {
        label: 'المسار الأول',
        title: 'محتاج أحسن قراءتي الأول',
        desc: 'هنبدأ معاك بـ 5 حصص تصحيح تلاوة حتى تصبح قراءتك متقنة، بعد ذلك نبدأ رحلة الحفظ مع تفسير ميسر لكل آية.'
      },
      {
        label: 'المسار الثاني',
        title: 'قراءتي كويسة وعايز أبدأ حفظ',
        desc: 'هنبدأ الحفظ مباشرة مع تصحيح مستمر للتلاوة، وكل جزء تحفظه ستفهم تفسيره بطريقة سهلة تساعدك على التثبيت.'
      }
    ]
  },
  3: {
    num: 'البرنامج الثالث',
    icon: '🏅',
    title: 'الحفظ المتقن + التفسير الشامل',
    body: `<p>هنا ليست رحلة حفظ فقط، بل رحلة فهم عميق لكتاب الله.</p>
      <p><strong>ستدرس في هذا البرنامج:</strong></p>
      <p>✦ <strong>التفسير الشامل</strong> — فهم عميق لكل آية</p>
      <p>✦ <strong>أسباب النزول</strong> — السياق التاريخي لكل سورة</p>
      <p>✦ <strong>الأحاديث النبوية</strong> المرتبطة بالآيات</p>
      <p>✦ <strong>أحكام التجويد</strong> بصورة تفصيلية</p>
      <p class="modal-gold-text">هذه الرحلة لمن يريد أن يكون من أهل القرآن بإتقان 🌟</p>`,
    hasPath: false
  }
};

let currentProg = null;
let selectedPath = null;
let formVisible = false;

// ===== OPEN MODAL =====
function openModal(n) {
  currentProg = n;
  selectedPath = null;
  formVisible = false;

  const prog = programs[n];
  document.getElementById('modalProgNum').textContent = prog.num + ' ' + prog.icon;
  document.getElementById('modalTitle').textContent = prog.title;

  // Build body
  let bodyHtml = prog.body;
  if (prog.hasPath && prog.paths) {
    bodyHtml += `<div class="path-options" id="modalPaths">`;
    prog.paths.forEach((p, i) => {
      bodyHtml += `<div class="path-option" onclick="selectModalPath(this, '${p.title}', ${n})" data-idx="${i}">
        <span class="path-label">${p.label}</span>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>`;
    });
    bodyHtml += `</div>`;
  }
  document.getElementById('modalBody').innerHTML = bodyHtml;

  // Build footer
  let footerHtml = '';
  if (prog.hasPath) {
    footerHtml = `<button class="btn-join" id="modalJoinBtn" onclick="showModalForm(${n})" disabled>اختر مسارك أولاً →</button>`;
  } else {
    footerHtml = `<button class="btn-join" id="modalJoinBtn" onclick="showModalForm(${n})">انضم الآن →</button>`;
  }
  document.getElementById('modalFooter').innerHTML = footerHtml;

  // Open overlay
  const overlay = document.getElementById('modalOverlay');
  const sheet = document.getElementById('modalSheet');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  gsap.fromTo(sheet,
    { y: '100%', scale: 0.97 },
    { y: '0%', scale: 1, duration: 0.55, ease: 'power3.out' }
  );
  gsap.from('#modalBody > *', { opacity: 0, y: 16, stagger: 0.07, duration: 0.4, delay: 0.25, ease: 'power2.out' });
}

// ===== SELECT PATH =====
function selectModalPath(el, pathTitle, progNum) {
  document.querySelectorAll('#modalPaths .path-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedPath = pathTitle;
  const btn = document.getElementById('modalJoinBtn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'انضم الآن →';
    gsap.from(btn, { scale: 0.96, duration: 0.25, ease: 'power2.out' });
  }
}

// ===== SHOW FORM IN MODAL =====
function showModalForm(n) {
  if (formVisible) return;
  formVisible = true;

  const body = document.getElementById('modalBody');
  const pathLine = selectedPath ? `<div id="selected-path-display">المسار المختار: ${selectedPath}</div>` : '';

  const formHtml = `<div class="reg-form-section" id="regFormSection" style="display:block;">
    <div style="border-top:1px solid var(--border-subtle);margin:1rem 0 1.25rem;"></div>
    <h3>🌿 سجّل بياناتك للانضمام</h3>
    ${pathLine}
    <form onsubmit="submitModalForm(event, ${n}, '${programs[n].title}')">
      <div class="field-group" id="fg-name-${n}">
        <input type="text" id="name-${n}" placeholder=" " autocomplete="name">
        <label for="name-${n}">الاسم بالكامل</label>
        <div class="field-error">الرجاء إدخال اسمك</div>
      </div>
      <div class="field-group" id="fg-wa-${n}">
        <input type="tel" id="wa-${n}" placeholder=" " autocomplete="tel">
        <label for="wa-${n}">رقم الواتساب</label>
        <div class="field-error">الرجاء إدخال رقم واتساب صحيح</div>
      </div>
      <div class="field-group" id="fg-age-${n}">
        <input type="number" id="age-${n}" placeholder=" " min="10" max="99">
        <label for="age-${n}">العمر</label>
        <div class="field-error">الرجاء إدخال عمر صحيح (10-99)</div>
      </div>
      <button type="submit" class="btn-join" style="margin-top:0.5rem">إرسال عبر واتساب 💚</button>
    </form>
  </div>`;

  body.insertAdjacentHTML('beforeend', formHtml);

  const formEl = document.getElementById('regFormSection');
  gsap.fromTo(formEl,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
  );

  // Update footer button
  const footerBtn = document.getElementById('modalJoinBtn');
  if (footerBtn) {
    footerBtn.style.display = 'none';
  }

  setTimeout(() => {
    const inp = formEl.querySelector('input');
    if (inp) inp.focus();
    // Scroll to form
    const modalBody = document.getElementById('modalBody');
    modalBody.scrollTo({ top: modalBody.scrollHeight, behavior: 'smooth' });
  }, 300);
}

// ===== SUBMIT FORM =====
function submitModalForm(e, n, progName) {
  e.preventDefault();
  const name = document.getElementById(`name-${n}`);
  const wa = document.getElementById(`wa-${n}`);
  const age = document.getElementById(`age-${n}`);
  let valid = true;

  [
    { el: name, fg: `fg-name-${n}`, check: v => v.trim().length >= 2 },
    { el: wa, fg: `fg-wa-${n}`, check: v => /^\d{7,15}$/.test(v.replace(/[\s\+\-]/g, '')) },
    { el: age, fg: `fg-age-${n}`, check: v => parseInt(v) >= 10 && parseInt(v) <= 99 },
  ].forEach(({ el, fg, check }) => {
    const ok = check(el.value);
    const fg_el = document.getElementById(fg);
    fg_el.classList.toggle('error', !ok);
    if (!ok) {
      valid = false;
      gsap.from(fg_el, { x: -6, duration: 0.05, repeat: 5, yoyo: true, ease: 'power2.inOut' });
    }
  });

  if (!valid) return;

  let fullProg = progName;
  if (selectedPath) fullProg += ` — ${selectedPath}`;

  const msg = `السلام عليكم ورحمة الله وبركاته،
أرغب في الانضمام إلى أكاديمية طريق الهداية.

الاسم: ${name.value.trim()}
العمر: ${age.value}
رقم الواتساب: ${wa.value.trim()}
البرنامج المختار: ${fullProg}`;

  window.open(`https://wa.me/201040907795?text=${encodeURIComponent(msg)}`, '_blank');
}

// ===== CLOSE MODAL =====
function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  const sheet = document.getElementById('modalSheet');
  gsap.to(sheet, { y: '100%', scale: 0.97, duration: 0.4, ease: 'power2.in', onComplete: () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    currentProg = null;
    selectedPath = null;
    formVisible = false;
  }});
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// Close on Escape
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== GSAP ANIMATIONS =====
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-verse', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', delay: 0.2 });
  gsap.from('.hero-tagline', { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out', delay: 0.5 });
  gsap.from('.hero-sub', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out', delay: 0.7 });
  gsap.from('#startBtn', { opacity: 0, scale: 0.85, duration: 0.7, ease: 'back.out(1.7)', delay: 0.9 });

  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  gsap.utils.toArray('.about-card').forEach((card, i) => {
    gsap.to(card, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 90%' }, delay: i * 0.1 });
  });

  gsap.utils.toArray('.prog-card').forEach((card, i) => {
    gsap.to(card, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%' }, delay: i * 0.15 });
  });

  gsap.from('footer', { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: 'footer', start: 'top 90%' } });
}