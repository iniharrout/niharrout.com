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
        '<a class="p27-nudge-wa" href="https://wa.me/917608844995?text=Hi%20Nihar%2C%20I%27d%20like%20to%20plan%20my%202027%20project.%20Can%20we%20talk%3F" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.07L2 22l5.07-1.5A9.94 9.94 0 1 0 12.04 2zm0 1.8a8.14 8.14 0 1 1-4.2 15.12l-.3-.18-3 .88.9-2.92-.2-.31A8.14 8.14 0 0 1 12.04 3.8zm-3.1 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.86 2.65.69 3.13.65.48-.04 1.54-.63 1.76-1.24.22-.6.22-1.12.15-1.23-.06-.11-.24-.17-.5-.3-.27-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.02-.15.17-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.78-.7-1.3-1.55-1.46-1.81-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.59-1.42-.8-1.94-.21-.5-.43-.44-.59-.45h-.5z"/></svg>Connect on WhatsApp</a>' +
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
