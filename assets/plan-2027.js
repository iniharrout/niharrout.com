/**
 * Homepage "planning for 2027" nudge: a small card, not a blocking pop-up. It appears once the visitor has
 * been on the page a while (or scrolled about a third of it), never while the 2027 section is on screen, and
 * stays away for 14 days after it is closed or used. Retire it after the new year: delete this file and its
 * <script> tag in index.html (and the .p27-nudge rules in editorial.css).
 */
(function () {
  'use strict';
  var KEY = 'p27-nudge-until';
  var section = document.getElementById('plan-2027');
  if (!section || location.pathname.replace(/\/+$/, '') !== '') return;
  try { if (Number(localStorage.getItem(KEY)) > Date.now()) return; } catch (e) {}

  var shown = false;
  function snooze() { try { localStorage.setItem(KEY, String(Date.now() + 14 * 864e5)); } catch (e) {} }
  function inView() { var r = section.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

  function show() {
    if (shown || inView() || document.documentElement.classList.contains('sc-lock') || document.querySelector('dialog[open]')) return;
    shown = true;
    var card = document.createElement('aside');
    card.className = 'p27-nudge';
    card.setAttribute('aria-label', 'Planning for 2027');
    card.innerHTML =
      '<span class="p27-nudge-tag">Planning for 2027</span>' +
      '<p class="p27-nudge-title">What are you building in 2027?</p>' +
      '<p class="p27-nudge-text">Book a free 30-minute call and get a written proposal within 24 hours.</p>' +
      '<div class="p27-nudge-actions">' +
        '<a class="p27-nudge-btn" href="https://calendly.com/creuto/meet" target="_blank" rel="noopener" data-book="true">Book a planning call</a>' +
        '<a class="p27-nudge-more" href="#plan-2027">See how it works</a>' +
      '</div>' +
      '<button class="p27-nudge-x" type="button" aria-label="Close">&times;</button>';
    document.body.appendChild(card);
    function close() { snooze(); card.classList.remove('is-in'); setTimeout(function () { card.remove(); }, 400); }
    card.querySelector('.p27-nudge-x').addEventListener('click', close);
    card.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { snooze(); setTimeout(close, 50); }); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('is-in'); }); });
  }

  // Try after 20 seconds, or once the visitor has scrolled a little; keep trying (quietly) while the 2027
  // section is on screen, so the card never covers it and is not lost.
  var armed = false;
  function arm() { if (armed || shown) return; armed = true; setTimeout(function () { armed = false; show(); }, 2500); }
  setTimeout(arm, 20000);
  addEventListener('scroll', function () {
    if (!shown && scrollY > innerHeight * 0.6 && !inView()) arm();
  }, { passive: true });
})();
