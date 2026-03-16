// === Cursor glow ===
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`;
});

// === Back to top ===
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// === Typewriter ===
const typewriterEl = document.getElementById('typewriter');
const typewriterPhrases = {
  ka: ['Front-end Developer', 'UI/UX Designer', 'Python Developer', 'Creative Coder'],
  en: ['Front-end Developer', 'UI/UX Designer', 'Python Developer', 'Creative Coder'],
  ru: ['Front-end Разработчик', 'UI/UX Дизайнер', 'Python Разработчик', 'Creative Coder']
};
let twLang = 'ka', twIndex = 0, twChar = 0, twDeleting = false;

function typewriterTick() {
  const phrases = typewriterPhrases[twLang] || typewriterPhrases.ka;
  const current = phrases[twIndex];
  if (!twDeleting) {
    typewriterEl.textContent = current.slice(0, ++twChar);
    if (twChar === current.length) {
      twDeleting = true;
      setTimeout(typewriterTick, 1800);
      return;
    }
  } else {
    typewriterEl.textContent = current.slice(0, --twChar);
    if (twChar === 0) {
      twDeleting = false;
      twIndex = (twIndex + 1) % phrases.length;
    }
  }
  setTimeout(typewriterTick, twDeleting ? 45 : 85);
}
typewriterTick();

// === Progress bars — animate on scroll ===
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const skillsBars = document.querySelector('.skills-bars');
if (skillsBars) barObserver.observe(skillsBars);

// === Scroll reveal ===
const reveals = document.querySelectorAll('section, .skill-card, .project-card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.style.opacity = '';
      entry.target.style.transform = '';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// === Smooth scroll ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu if open
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
});

// === Hamburger / Mobile menu ===
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }
});

// === Formspree handler ===
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = '⏳';
    btn.disabled = true;

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        contactForm.style.display = 'none';
        successMsg.classList.remove('hidden');
      } else {
        alert('შეცდომა. სცადე მოგვიანებით ❗');
        btn.disabled = false;
        btn.textContent = t[currentLang]?.form_send || 'გაგზავნა';
      }
    } catch {
      alert('ქსელის შეცდომა ❗');
      btn.disabled = false;
    }
  });
}

// === Floating contact card ===
const floatBtn = document.getElementById('floating-contact-btn');
const floatCard = document.getElementById('floating-contact-card');

floatBtn.addEventListener('click', e => {
  e.stopPropagation();
  const isOpen = floatCard.style.display === 'block';
  floatCard.style.display = isOpen ? 'none' : 'block';
});

document.addEventListener('click', e => {
  if (!floatCard.contains(e.target) && !floatBtn.contains(e.target)) {
    floatCard.style.display = 'none';
  }
});

// === TRANSLATIONS ===
let currentLang = 'ka';

const t = {
  ka: {
    nav_skills: 'Skills',
    nav_projects: 'პროექტები',
    nav_contact: 'კონტაქტი',
    hero_badge: '✦ ხელმისაწვდომია',
    hero_greeting: 'გამარჯობა, მე ვარ',
    hero_text: 'Front-end დეველოპერი და UI/UX დიზაინერი. მიყვარს თანამედროვე, დინამიკური ინტერფეისების შექმნა 💡',
    hero_btn: 'ჩემი პროექტები',
    hero_btn2: 'კონტაქტი',
    skills_title: 'ენები და ტექნოლოგიები',
    projects_title: 'პროექტები',
    p1_title: 'Portfolio Website',
    p1_text: 'სრულად რეზპონსიული ვებსაიტი. HTML, CSS, JS. Dark/light რეჟიმი.',
    p2_title: 'Task Manager App',
    p2_text: 'ამოცანების მენეჯმენტი, შენახვა და რედაქტირება. LocalStorage.',
    p3_title: 'Weather Dashboard',
    p3_text: 'ამინდის პროგნოზი OpenWeather API-დან. ქალაქის ძებნა.',
    p4_title: 'Logo Design Collection',
    p4_text: 'ბრენდული ლოგოების გალერეა. მინიმალისტური, 3D, მოდერნი.',
    p5_title: 'UI/UX Design System',
    p5_text: 'დიზაინის სისტემის პროტოტიპი Figma-ში. კომპონენტები, ფერები.',
    p6_title: 'Full-Stack Platform',
    p6_text: 'Node.js + Express.js + MongoDB. ავტორიზაცია, CRUD.',
    p7_title: 'E-Commerce Storefront',
    p7_text: 'პროდუქციის კატალოგი, კალათა, შეკვეთა. Checkout UI.',
    p8_title: 'Landing Page',
    p8_text: 'მოდერნული ლენდინგი ანიმაციებით. SEO ოპტიმიზაცია.',
    contact_title: 'დამიკავშირდი',
    form_name: 'შენი სახელი',
    form_email: 'ელ. ფოსტა',
    form_msg: 'შეტყობინება...',
    form_send: 'გაგზავნა',
    success_title: 'შეტყობინება გაიგზავნა!',
    success_text: 'გმადლობ! მალე გიპასუხებ 💬',
  },
  en: {
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    hero_badge: '✦ Available for work',
    hero_greeting: "Hi, I'm",
    hero_text: 'Front-end Developer and UI/UX Designer. I love creating modern, dynamic, user-centered interfaces 💡',
    hero_btn: 'My Projects',
    hero_btn2: 'Contact Me',
    skills_title: 'Languages & Technologies',
    projects_title: 'Projects',
    p1_title: 'Portfolio Website',
    p1_text: 'Fully responsive personal website. HTML, CSS, JS. Dark/light mode.',
    p2_title: 'Task Manager App',
    p2_text: 'Task management, saving and editing. Data stored in LocalStorage.',
    p3_title: 'Weather Dashboard',
    p3_text: 'Live weather from OpenWeather API. City search and auto location.',
    p4_title: 'Logo Design Collection',
    p4_text: 'Brand logo gallery. Minimalist, 3D, modern styles.',
    p5_title: 'UI/UX Design System',
    p5_text: 'Design system prototype in Figma. Components, colors, typography.',
    p6_title: 'Full-Stack Platform',
    p6_text: 'Node.js + Express.js + MongoDB. Auth, CRUD, comments.',
    p7_title: 'E-Commerce Storefront',
    p7_text: 'Product catalog, cart, order system. Interactive checkout UI.',
    p8_title: 'Landing Page',
    p8_text: 'Modern landing with animations and CTAs. SEO optimized.',
    contact_title: 'Get in Touch',
    form_name: 'Your Name',
    form_email: 'Email',
    form_msg: 'Message...',
    form_send: 'Send',
    success_title: 'Message Sent!',
    success_text: "Thanks for reaching out! I'll reply soon 💬",
  },
  ru: {
    nav_skills: 'Навыки',
    nav_projects: 'Проекты',
    nav_contact: 'Контакты',
    hero_badge: '✦ Открыт для работы',
    hero_greeting: 'Привет, я',
    hero_text: 'Front-end разработчик и UI/UX дизайнер. Люблю создавать современные, динамичные интерфейсы 💡',
    hero_btn: 'Мои проекты',
    hero_btn2: 'Связаться',
    skills_title: 'Языки и технологии',
    projects_title: 'Проекты',
    p1_title: 'Portfolio Website',
    p1_text: 'Полностью адаптивный сайт. HTML, CSS, JS. Тёмная/светлая тема.',
    p2_title: 'Task Manager App',
    p2_text: 'Управление задачами, сохранение. Данные в LocalStorage.',
    p3_title: 'Weather Dashboard',
    p3_text: 'Прогноз погоды через OpenWeather API. Поиск города.',
    p4_title: 'Logo Design Collection',
    p4_text: 'Галерея логотипов. Минимализм, 3D, современный стиль.',
    p5_title: 'UI/UX Design System',
    p5_text: 'Прототип дизайн-системы в Figma. Компоненты, цвета.',
    p6_title: 'Full-Stack Platform',
    p6_text: 'Node.js + Express.js + MongoDB. Авторизация, CRUD.',
    p7_title: 'E-Commerce Storefront',
    p7_text: 'Каталог товаров, корзина, заказы. Checkout UI.',
    p8_title: 'Landing Page',
    p8_text: 'Современный лендинг с анимациями. SEO оптимизация.',
    contact_title: 'Связаться',
    form_name: 'Ваше имя',
    form_email: 'Эл. почта',
    form_msg: 'Сообщение...',
    form_send: 'Отправить',
    success_title: 'Сообщение отправлено!',
    success_text: 'Спасибо! Скоро отвечу 💬',
  }
};

function applyLang(lang) {
  currentLang = lang;
  twLang = lang;
  twIndex = 0; twChar = 0; twDeleting = false;
  const tr = t[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (tr[key] !== undefined) el.textContent = tr[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (tr[key] !== undefined) el.placeholder = tr[key];
  });
}

document.querySelectorAll('.lang-switcher img').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lang-switcher img').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyLang(btn.dataset.lang);
  });
});

// Init Georgian
applyLang('ka');