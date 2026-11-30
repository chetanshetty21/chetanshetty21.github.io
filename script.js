document.addEventListener('DOMContentLoaded', () => {

  /* ---- Years of experience (auto-updates; started Sept 2023) ---- */
  const start = new Date(2023, 8, 1); // month is 0-based -> September
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (now.getMonth() < start.getMonth()) years--;
  const yearsText = Math.max(years, 1) + '+';
  document.querySelectorAll('[data-years]').forEach(el => (el.textContent = yearsText));

  document.getElementById('year').textContent = now.getFullYear();

  /* ---- Theme toggle (remembers choice) ---- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const setTheme = (t) => {
    root.setAttribute('data-theme', t);
    themeBtn.innerHTML = t === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  let saved = 'dark';
  try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
  setTheme(saved);
  themeBtn.addEventListener('click', () => {
    setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });

  /* ---- Mobile menu ---- */
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  });
  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    })
  );

  /* ---- Sticky navbar, back-to-top, active link ---- */
  const navbar = document.getElementById('navbar');
  const toTop = document.getElementById('toTop');
  const links = [...menu.querySelectorAll('a')];
  const sections = links.map(l => document.querySelector(l.getAttribute('href')));

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('sticky', y > 20);
    toTop.classList.toggle('show', y > 500);

    let current = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop - 140 <= y) current = i; });
    links.forEach((l, i) => l.classList.toggle('active', i === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Typing effect (no library) ---- */
  const words = ['Java Developer', 'Spring Boot Developer', 'Backend Engineer'];
  const el = document.getElementById('typing');
  let w = 0, c = 0, deleting = false;
  (function type() {
    const word = words[w];
    el.textContent = word.substring(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
    else if (!deleting) { deleting = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 45); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
  })();

  /* ---- Scroll reveal ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(r => io.observe(r));

  /* ---- Contact form -> opens the visitor's email app ---- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const body = `${msg}\n\n- ${name} (${email})`;
    window.location.href =
      'mailto:chetansv.xworkz@gmail.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
});0
