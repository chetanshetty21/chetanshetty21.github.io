.skill-card h3 i { color: var(--accent); }

/* PROJECTS */
.projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 22px; }
.p-icon {
  width: 52px; height: 52px; border-radius: 14px; display: grid; place-items: center;
  font-size: 22px; color: #fff; margin-bottom: 16px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
}
.project h3 { font-family: 'Space Grotesk', sans-serif; margin-bottom: 8px; }
.project p { color: var(--muted); font-size: 15px; }
.project .link { display: inline-block; margin-top: 16px; color: var(--accent); font-weight: 600; font-size: 14px; }
.project .link:hover i { transform: translateX(4px); }
.project .link i { transition: transform .2s; }

/* EDUCATION */
.edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px; }
.edu-card i { font-size: 26px; color: var(--accent); margin-bottom: 12px; }
.edu-card h3 { font-size: 17px; }
.edu-card p { color: var(--muted); font-size: 14px; }
.edu-card span { font-size: 13px; color: var(--accent-2); font-weight: 600; }

/* CONTACT */
.contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 40px; }
.contact-info h3 { font-family: 'Space Grotesk', sans-serif; font-size: 24px; margin-bottom: 10px; }
.contact-info p { color: var(--muted); margin-bottom: 20px; }
.contact-info li { display: flex; gap: 14px; align-items: center; margin-bottom: 14px; word-break: break-word; }
.contact-info i { color: var(--accent); width: 20px; text-align: center; }
.contact-info a:hover { color: var(--accent); }

.contact-form { display: flex; flex-direction: column; gap: 14px; }
.contact-form .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.contact-form input, .contact-form textarea {
  width: 100%; padding: 14px 16px; border-radius: 10px;
  background: var(--card); color: var(--text);
  border: 1px solid var(--border); font: inherit; outline: none;
  transition: border-color .2s;
}
.contact-form input:focus, .contact-form textarea:focus { border-color: var(--accent); }
.contact-form textarea { resize: vertical; }
.contact-form .btn { align-self: flex-start; }

/* FOOTER + TOP */
footer { text-align: center; padding: 26px 0; border-top: 1px solid var(--border); color: var(--muted); font-size: 14px; }
.to-top {
  position: fixed; right: 24px; bottom: 24px; width: 44px; height: 44px;
  border-radius: 12px; border: none; cursor: pointer; font-size: 22px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff;
  opacity: 0; pointer-events: none; transform: translateY(10px); transition: all .3s; z-index: 90;
}
.to-top.show { opacity: 1; pointer-events: auto; transform: none; }

/* SCROLL REVEAL */
.reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: none; }

/* Enhanced visual effects — preserve original design */
#scrollProgress { position: fixed; top: 0; left: 0; height: 3px; width: 0; z-index: 120; background: linear-gradient(90deg,var(--accent),var(--accent-2)); }
.hero { position: relative; isolation: isolate; overflow: hidden; }
.hero::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(ellipse at 80% 28%, rgba(56,189,248,.13), transparent 55%), radial-gradient(ellipse at 15% 40%, rgba(139,92,246,.09), transparent 55%); }
.hero::after { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .12; background-image: radial-gradient(var(--accent) 1px,transparent 1px); background-size: 35px 35px; mask-image: linear-gradient(to bottom,transparent,#000,transparent); animation: grid-drift 18s linear infinite; }
@keyframes grid-drift { to { background-position: 35px 35px; } }
.img-wrap::after { content: ''; position: absolute; inset: -15px; border-radius: 50%; border: 1px dashed var(--accent); opacity: .65; animation: orbit 25s linear infinite; pointer-events: none; }
@keyframes orbit { to { transform: rotate(360deg); } }
.dot { animation: open-pulse 2s infinite; }
@keyframes open-pulse { 50% { box-shadow: 0 0 0 7px rgba(34,197,94,.05); } }
.hero h2 { min-height: 1.7em; }
.tech-strip { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin: -15px 0 35px; }
.tech-strip span { display: flex; align-items: center; gap: 8px; background: var(--card); border: 1px solid var(--border); padding: 10px 15px; border-radius: 12px; font-size: 14px; }
.tech-strip img { width: 27px; height: 27px; object-fit: contain; }
.architecture { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px; font-size: 11px; color: var(--accent); }
.architecture span { border: 1px solid var(--border); background: var(--bg-alt); border-radius: 6px; padding: 5px 7px; }
.form-note { color: var(--muted); }
.nav-actions { position: relative; z-index: 102; }
@media(max-width: 380px) { .skills-grid,.projects-grid,.edu-grid { grid-template-columns: minmax(0,1fr); } }

/* RESPONSIVE */
@media (max-width: 900px) {
  .hero-grid, .about-grid, .contact-grid { grid-template-columns: 1fr; }
  .hero-img { order: -1; }
  .img-wrap { width: 240px; height: 240px; }
  .initials { font-size: 64px; }
  .stats { grid-template-columns: repeat(2, 1fr); }
  .hamburger { display: block; }
  .menu {
    position: fixed; top: 0; right: -100%; width: 70%; max-width: 300px; height: 100vh;
    flex-direction: column; padding: 90px 30px; gap: 22px;
    background: var(--bg); border-left: 1px solid var(--border);
    transition: right .3s;
  }
  .menu.open { right: 0; }
  .menu a { font-size: 18px; }
}
@media (max-width: 560px) {
  section { padding: 70px 0; }
  .contact-form .row { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; }
}
