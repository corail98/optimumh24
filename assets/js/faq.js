/**
 * OptimumH24 — FAQ Accordion
 * Handles all .faq-item elements on the page.
 * Keyboard accessible, ARIA-compliant, CSS-driven animation.
 */
(function () {
  'use strict';

  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const question = item.querySelector('.faq-question');
      const answer   = item.querySelector('.faq-answer');
      if (!question || !answer) return;

      // Give each answer a unique id for aria-controls
      const id = 'faq-' + Math.random().toString(36).slice(2, 8);
      answer.id = id;
      question.setAttribute('aria-controls', id);

      question.addEventListener('click', () => toggle(item));
      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(item); }
        if (e.key === 'Escape') close(item);
      });
    });
  }

  function toggle(item) {
    item.classList.contains('open') ? close(item) : open(item);
  }

  function open(item) {
    const question = item.querySelector('.faq-question');
    item.classList.add('open');
    question.setAttribute('aria-expanded', 'true');
  }

  function close(item) {
    const question = item.querySelector('.faq-question');
    item.classList.remove('open');
    question.setAttribute('aria-expanded', 'false');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFAQ);
  } else {
    initFAQ();
  }
})();
