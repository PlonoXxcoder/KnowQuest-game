// Disposition de la correction : aucune règle de score ni donnée de profil.
(() => {
  'use strict';
    // Garde la correction visible dans la zone des réponses, sans déplacer
    // le focus clavier. L'observateur suit aussi cadeaux, polices et rotations.
    let feedbackObserver = null;
    let feedbackFrame = 0;
    function setOpen(open) {
      feedbackObserver?.disconnect();
      cancelAnimationFrame(feedbackFrame);
      const scr = document.getElementById('scrQuiz');
      if (scr) scr.classList.toggle('banner-open', open);
      const body = scr?.querySelector('.q-body');
      if (!body) return;
      if (!open) { body.scrollTop = 0; return; }
      document.getElementById('vBanner').scrollTop = 0;
      const reveal = () => {
        cancelAnimationFrame(feedbackFrame);
        feedbackFrame = requestAnimationFrame(() => {
          if (!scr.classList.contains('banner-open') || !scr.classList.contains('active')) return;
          const target = body.querySelector('#qAnswers .correct') ||
                         document.getElementById('qAnswers')?.lastElementChild;
          if (!target) return;
          const rect = target.getBoundingClientRect(), area = body.getBoundingClientRect();
          const delta = rect.height > area.height - 24 ? rect.top - area.top - 12 :
            rect.bottom > area.bottom - 12 ? rect.bottom - area.bottom + 12 :
            rect.top < area.top + 12 ? rect.top - area.top - 12 : 0;
          if (Math.abs(delta) > 1) body.scrollBy({top: delta,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
        });
      };
      feedbackObserver = new ResizeObserver(reveal);
      feedbackObserver.observe(body);
      reveal();
    }
  window.QuizFeedback = { setOpen };
})();
