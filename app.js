const header = `<header class="site-header" id="top"><div class="site-header-inner"><a class="brand" href="index.html"><span class="cube-mark"><i></i><i></i><i></i></span><span>RANJIT <em>ENGINEERING</em></span></a><nav class="desktop-nav" aria-label="Main navigation"><details class="nav-cell"><summary>WORK <span>⌟</span></summary><div class="nav-panel"><a href="work.html"><b>SELECTED WORK</b><small>Projects, models, and decisions</small></a><a href="services.html"><b>SERVICES</b><small>Design, review, documentation</small></a></div></details><a class="nav-cell" href="services.html">SERVICES</a><details class="nav-cell"><summary>PROCESS <span>⌟</span></summary><div class="nav-panel"><a href="services.html#brief">01 / UNDERSTAND</a><a href="services.html#model">02 / MODEL</a><a href="services.html#review">03 / VERIFY</a></div></details><a class="nav-cell" href="about.html">ABOUT</a><a class="nav-cell nav-contact" href="contact.html">CONTACT US <span>→</span></a></nav><button class="mobile-toggle" aria-label="Open navigation">MENU</button></div><div class="mobile-nav"><a href="work.html">WORK</a><a href="services.html">SERVICES</a><a href="about.html">ABOUT</a><a href="contact.html">CONTACT</a></div></header>`;
const footer = `<footer class="site-footer"><div class="footer-brand"><span class="cube-mark"><i></i><i></i><i></i></span><b>RANJIT ENGINEERING</b></div><div class="footer-links"><a href="work.html">WORK</a><a href="services.html">SERVICES</a><a href="about.html">ABOUT</a><a href="contact.html">CONTACT</a></div><div class="footer-meta"><span>© 2026 Ranjit / Placeholder portfolio</span><span>MECHANICAL ENGINEERING · CHARTERED ENGINEER</span></div></footer>`;
document.querySelector('#site-header').innerHTML = header;
document.querySelector('#site-footer').innerHTML = footer;
document.querySelector('.mobile-toggle')?.addEventListener('click', () => document.body.classList.toggle('nav-open'));
document.querySelectorAll('details.nav-cell').forEach(detail => detail.addEventListener('toggle', () => { if (detail.open) document.querySelectorAll('details.nav-cell').forEach(other => { if (other !== detail) other.removeAttribute('open'); }); }));
window.addEventListener('scroll', () => document.body.classList.toggle('is-scrolled', scrollY > 20));
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), {threshold:.12});
document.querySelectorAll('.section-rule').forEach(el => revealObserver.observe(el));
const inspection = document.querySelector('[data-inspection]');
if (inspection) {
  const steps = [...inspection.querySelectorAll('.review-step')]; const state = inspection.querySelector('.stage-state'); const note = inspection.querySelector('.blueprint-note');
  const setStep = name => { steps.forEach(s => s.classList.toggle('is-active', s.dataset.step === name)); state.textContent = name.toUpperCase(); inspection.dataset.state = name; note.innerHTML = name === 'diagnose' ? 'R / 04<br>ISSUE FOUND<br>CHECK LOAD<br>PATH' : name === 'resolve' ? 'R / 04<br>PROPOSAL<br>READY FOR<br>REVIEW' : name === 'verify' ? 'R / 04<br>EVIDENCE<br>PACK<br>RETAINED' : 'R / 04<br>CHECKING<br>INTERFACE<br>CLEARANCE'; };
  steps.forEach(step => step.addEventListener('click', () => setStep(step.dataset.step)));
}

// Shared architectural route transition for the static multi-page site.
const transition = document.createElement('div');
transition.className = 'page-transition';
transition.innerHTML = `
  <div class="page-transition__grid"></div>
  <div class="page-transition__core"></div>
`;
document.body.appendChild(transition);

// Opening animation on every page.
requestAnimationFrame(() => {
  transition.classList.add('is-opening');
});

// Animate internal HTML page links before navigating.
document.addEventListener('click', event => {
  const link = event.target.closest('a');

  if (!link || link.target === '_blank' || !link.href) return;

  const url = new URL(link.href);
  if (url.origin !== window.location.origin) return;
  if (!url.pathname.endsWith('.html')) return;

  event.preventDefault();
  transition.classList.remove('is-opening');
  transition.classList.add('is-closing');

  window.setTimeout(() => {
    window.location.href = link.href;
  }, 560);
});
