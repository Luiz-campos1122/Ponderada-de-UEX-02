/* scripts.js — Portfólio Luiz Eduardo
   Interações implementadas:
   1. Hover cards (CSS puro — ver styles.css)
   2. Dropdown menu nav (CSS puro — ver styles.css)
   3a. Accordion "ver detalhes" nos projetos
   3b. Scroll reveal nas seções
*/

/* ══════════════════════════════════════════
   INTERAÇÃO 3a — ACCORDION (ver detalhes)
══════════════════════════════════════════ */
function toggleAccordion(id) {
  const body = document.getElementById(id);
  const btn  = body.previousElementSibling; // o botão accordion-btn
  const arrow = btn.querySelector('.acc-arrow');
  const isOpen = body.classList.contains('open');

  // fecha todos os outros primeiro
  document.querySelectorAll('.accordion-body.open').forEach(function(el) {
    el.classList.remove('open');
    const otherBtn = el.previousElementSibling;
    if (otherBtn) {
      otherBtn.querySelector('.acc-arrow').style.transform = 'rotate(0deg)';
    }
  });

  // abre ou fecha o clicado
  if (!isOpen) {
    body.classList.add('open');
    arrow.style.transform = 'rotate(180deg)';
  }
}

/* ══════════════════════════════════════════
   INTERAÇÃO 3b — SCROLL REVEAL
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

  var reveals = document.querySelectorAll('.reveal');

  // IntersectionObserver: dispara quando o elemento entra na tela
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // para de observar depois de revelar
      }
    });
  }, {
    threshold: 0.12 // elemento precisa estar 12% visível para acionar
  });

  reveals.forEach(function (el) {
    observer.observe(el);
  });

});