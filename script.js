document.addEventListener('DOMContentLoaded', () => {
  const start = new Date(2023, 8, 1);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())) years--;
  document.querySelectorAll('[data-years]').forEach(el => el.textContent = Math.max(years, 0) + '+');
  document.getElementById('year').textContent = now.getFullYear();
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const setTheme = t => {
    root.setAttribute('data-theme', t);
    themeBtn.innerHTML = t === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  let saved = 'dark';
  try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
  setTheme(saved === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'));
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menuBtn');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  const links = [...menu.querySelectorAll('a')];
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const navbar = document.getElementById('navbar');
  const toTop = document.getElementById('toTop');
  const progress = document.getElementById('scrollProgress');
  const sections = links.map(l => document.querySelector(l.getAttribute('href')));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('sticky', y > 20);
    toTop.classList.toggle('show', y > 500);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (total > 0 ? Math.min(100, Math.max(0, y / total * 100)) : 0) + '%';
    let current = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop - 140 <= y) current = i; });
    links.forEach((l, i) => l.classList.toggle('active', i === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
  // Original typing animation: types one letter, pauses, deletes one letter, repeats.
  const words = ['Java Developer', 'Spring Boot Developer', 'Backend Engineer', 'Software Engineer'];
  const el = document.getElementById('typing');
  let w = 0, c = 0, deleting = false;
  if (!reduced) (function type() {
    const word = words[w];
    el.textContent = word.substring(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
    else if (!deleting) { deleting = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 45); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
  })();
  const reveal = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) reveal.forEach(r => r.classList.add('visible'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    reveal.forEach(r => io.observe(r));
  }
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const body = `${msg}\n\n- ${name} (${email})`;
    window.location.href = 'mailto:chetansv.xworkz@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
});
