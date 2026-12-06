/**
 * Homepage "planning for 2027" widget (replaces the WhatsApp float on the homepage). A small pill stays at the
 * bottom right once the visitor scrolls; it opens a card with two actions: book a planning call, or connect on
 * WhatsApp. The card opens by itself once (after a while or a little scrolling, never while the 2027 section is
 * on screen) and stays closed for 14 days after it is closed or used; the pill always stays.
 * Retire it after the new year: delete this file, its <script> tag in index.html, the .p27-* rules in
 * editorial.css and the data-no-wa attribute on <body>.
 */
(function () {
  'use strict';
  if (location.pathname.replace(/\/+$/, '') !== '') return;
  var section = document.getElementById('plan-2027');
  var KEY = 'p27-nudge-until';
  var WA = 'https://wa.me/917608844995?text=Hi%20Nihar%2C%20I%27d%20like%20to%20plan%20my%202027%20project.%20Can%20we%20talk%3F';
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.07L2 22l5.07-1.5A9.94 9.94 0 1 0 12.04 2zm0 1.8a8.14 8.14 0 1 1-4.2 15.12l-.3-.18-3 .88.9-2.92-.2-.31A8.14 8.14 0 0 1 12.04 3.8zm-3.1 4.2c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15s.92 2.5 1.05 2.67c.13.17 1.8 2.86 4.45 3.9 2.2.86 2.65.69 3.13.65.48-.04 1.54-.63 1.76-1.24.22-.6.22-1.12.15-1.23-.06-.11-.24-.17-.5-.3-.27-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.67.85-.82 1.02-.15.17-.3.2-.57.07-.26-.13-1.1-.4-2.1-1.3-.78-.7-1.3-1.55-1.46-1.81-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.59-1.42-.8-1.94-.21-.5-.43-.44-.59-.45h-.5z"/></svg>';

  function snoozed() { try { return Number(localStorage.getItem(KEY)) > Date.now(); } catch (e) { return false; } }
  function snooze() { try { localStorage.setItem(KEY, String(Date.now() + 14 * 864e5)); } catch (e) {} }
  function inView() { if (!section) return false; var r = section.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'p27-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'p27-card');
  fab.innerHTML = '<i class="p27-fab-dot" aria-hidden="true"></i><span class="p27-fab-long">What are you building in 2027?</span><span class="p27-fab-short">Planning 2027?</span>';

  var card = document.createElement('aside');
  card.id = 'p27-card';
  card.className = 'p27-nudge';
  card.hidden = true;
  card.setAttribute('aria-label', 'Planning for 2027');
  card.innerHTML =
    '<span class="p27-nudge-tag">Planning for 2027</span>' +
    '<p class="p27-nudge-title">What are you building in 2027?</p>' +
    '<p class="p27-nudge-text">Book a free 30-minute call and get a written proposal within 24 hours.</p>' +
    '<div class="p27-nudge-actions">' +
      '<a class="p27-nudge-btn" href="https://calendly.com/creuto/meet" target="_blank" rel="noopener" data-book="true">Book a planning call</a>' +
      '<a class="p27-nudge-wa" href="' + WA + '" target="_blank" rel="noopener">' + WA_ICON + 'Connect on WhatsApp</a>' +
    '</div>' +
    '<button class="p27-nudge-x" type="button" aria-label="Close">&times;</button>';
  document.body.appendChild(card);
  document.body.appendChild(fab);

  var open = false, autoDone = false;
  function setOpen(on) {
    open = on;
    fab.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { card.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('is-in'); }); }); }
    else { card.classList.remove('is-in'); setTimeout(function () { if (!open) card.hidden = true; }, 350); }
  }
  fab.addEventListener('click', function () { setOpen(!open); if (open) snooze(); });
  card.querySelector('.p27-nudge-x').addEventListener('click', function () { snooze(); setOpen(false); });
  card.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { snooze(); setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { snooze(); setOpen(false); fab.focus(); } });

  // the pill shows once the visitor has scrolled a little, as the WhatsApp button used to
  function sync() { fab.classList.toggle('is-on', scrollY > 320); }
  addEventListener('scroll', sync, { passive: true }); sync();

  // the card opens by itself once, when it will not cover the 2027 section
  var armed = false;
  function auto() {
    if (autoDone || open || snoozed()) return;
    if (inView() || document.documentElement.classList.contains('sc-lock') || document.querySelector('dialog[open]')) return;
    autoDone = true; setOpen(true);
  }
  function arm() { if (armed || autoDone) return; armed = true; setTimeout(function () { armed = false; auto(); }, 2500); }
  setTimeout(arm, 20000);
  addEventListener('scroll', function () { if (!autoDone && scrollY > innerHeight * 0.6 && !inView()) arm(); }, { passive: true });
})();
