(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('invitation');
  const entry = $('doors');
  const gate = entry.querySelector('.gate');
  const openButton = entry.querySelector('.open');
  const screens = Array.from(root.querySelectorAll('.page'));
  const controls = root.querySelector('nav');
  const music = $('music');
  const sound = $('sound');
  const journey = root.querySelector('.journey');
  const clock = root.querySelector('.clock');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['Open invitation', ...screens.map(s => s.getAttribute('aria-label'))];
  const nextLabel = $('next').querySelector('span');
  const nextIcon = $('next').querySelector('use');
  let page = 0;
  let busy = false;
  let pointer;

  // Keep one track across all pages and remember the guest's choice on replay.
  let musicEnabled = true;
  music.volume = .45;
  function updateSound() {
    const playing = !music.paused && !music.error;
    sound.classList.toggle('playing', playing);
    sound.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  }
  function syncMusic() {
    if (!page || !musicEnabled || document.hidden) music.pause();
    else if (music.paused) music.play().catch(updateSound);
  }
  for (const event of ['play', 'pause', 'error']) music.addEventListener(event, updateSound);
  document.addEventListener('visibilitychange', syncMusic);
  sound.addEventListener('click', e => {
    e.stopPropagation();
    musicEnabled = music.paused;
    syncMusic();
  });

  // Stagger petals across both margins so they frame the text and faces.
  function scatter(container, count, petals = false) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const mote = document.createElement('i');
      const inset = 1 + Math.random() * 15;
      const x = petals ? (i % 2 ? 98 - inset : inset) : Math.random() * 100;
      const duration = petals ? 7 + Math.random() * 6 : 6 + Math.random() * 10;
      mote.style.setProperty('--x', x + '%');
      mote.style.setProperty('--s', (petals ? 1.25 + Math.random() * 1.95 : .27 + Math.random() * .6) + 'rem');
      mote.style.setProperty('--dx', (Math.random() * 10 - 5) + 'rem');
      mote.style.setProperty('--t', -(i + Math.random()) / count * duration + 's');
      mote.style.setProperty('--d', duration + 's');
      fragment.append(mote);
    }
    container.append(fragment);
  }
  scatter(root.querySelector('.dust'), 24);
  scatter(root.querySelector('.petals'), 34, true);
  scatter(root.querySelector('.halo'), 13);

  // The explicit offset keeps the countdown correct outside India.
  const target = Date.parse($('wedding-date').dateTime);
  const digits = Array.from(root.querySelectorAll('.digits b'));
  let timer;
  function tick() {
    clearTimeout(timer);
    const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const units = [Math.floor(seconds/86400), Math.floor(seconds/3600)%24, Math.floor(seconds/60)%60, seconds%60];
    digits.forEach((el, i) => {
      const text = String(units[i]).padStart(2,'0');
      if (el.textContent !== text) el.textContent = text;
    });
    clock.classList.toggle('arrived', seconds === 0);
    const heading = seconds ? 'Until we wed' : Date.now() < target + 64800000 ? 'Our wedding day' : 'Just married';
    if ($('clock-heading').textContent !== heading) $('clock-heading').textContent = heading;
    if (screens[page - 1] === clock && !document.hidden && (seconds || heading === 'Our wedding day')) {
      timer = setTimeout(tick, seconds ? 1005 - Date.now()%1000 : 30000);
    }
  }
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);
  tick();

  function refreshControls() {
    controls.hidden = sound.hidden = !page;
    controls.classList.toggle('over-painting', screens[page - 1] === journey);
    controls.classList.toggle('closing-credit', page === screens.length);
    nextLabel.textContent = page === screens.length ? 'Replay' : 'Tap to continue';
    nextIcon.setAttribute('href', page === screens.length ? '#again' : '#arrow');
    $('next').setAttribute('aria-label', page === screens.length ? 'Replay invitation' : 'Next page, ' + names[page+1]);
    $('back').setAttribute('aria-label', page === 1 ? 'Close the doors' : 'Back to ' + names[page-1]);
  }

  function go(to) {
    if (busy || to < 0 || to === page) return;
    const old = page;
    const replay = to > screens.length;
    const keyboard = document.activeElement.matches(':focus-visible');
    page = replay ? 0 : to;
    const prior = screens[old-1], upcoming = screens[page-1];
    busy = true;
    root.classList.toggle('reverse', page < old);
    if (prior) prior.inert = true;
    if (upcoming) {
      upcoming.hidden = false;
      upcoming.inert = false;
      upcoming.classList.add('active');
    }
    // Decode the next illustration in the background while this page is read.
    screens[page]?.querySelectorAll('img').forEach(img => {
      if (img.decode) img.decode().catch(() => {});
    });
    if (old === 0) {
      // Mobile browsers need play() in the opening gesture, before any animation delay.
      syncMusic();
      root.classList.add('opening');
      entry.classList.add('moving');
      openButton.disabled = true;
      void entry.offsetWidth;
      entry.classList.add('opened');
    } else if (!page) {
      syncMusic();
      music.currentTime = 0;
      entry.hidden = false;
      entry.classList.add('closing');
      void entry.offsetWidth;
      entry.classList.remove('opened');
    } else {
      prior.classList.add('outgoing');
      upcoming.classList.add('entering');
    }
    root.dataset.page = String(page);
    // Change between the centre navigation and the corner credit while faded out.
    const changingFooter = page && old && (page === screens.length || old === screens.length);
    if (changingFooter && !motion.matches && controls.animate) {
      const fade = controls.animate({opacity:[1,0]}, {duration:220, easing:'ease-in'});
      fade.onfinish = () => {
        refreshControls();
        controls.animate({opacity:[0,1]}, {duration:420, easing:'ease-out'});
      };
    } else if (page) refreshControls();
    tick();
    function finish() {
      if (prior) {
        prior.hidden = prior !== screens[0] || page !== 0;
        prior.classList.remove('active', 'outgoing');
      }
      if (upcoming) upcoming.classList.remove('entering');
      entry.hidden = page !== 0;
      entry.classList.remove('moving','closing');
      root.classList.remove('opening');
      openButton.disabled = page !== 0;
      if (!page) refreshControls();
      $('status').textContent = names[page];
      busy = false;
      if (keyboard) {
        const button = page ? $('next') : openButton;
        button.focus({preventScroll:true});
      }
    }
    // Wait for the actual gate or page fade, independent of the frame rate.
    const surface = !old || !page ? gate : upcoming;
    const animations = motion.matches || !surface.getAnimations ? [] : surface.getAnimations();
    if (animations.length) Promise.allSettled(animations.map(a => a.finished)).then(finish);
    else finish();
  }

  document.addEventListener('click', e => {
    if (e.target.closest('a') || busy) return;
    if (e.target.closest('#back')) go(page - 1);
    else go(page + 1);
  });
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.altKey || e.ctrlKey || e.repeat) return;
    if (e.key === 'ArrowLeft') go(page - 1);
    if (e.key === 'ArrowRight' || (['Enter',' '].includes(e.key) && !e.target.closest('a,button'))) {
      e.preventDefault(); go(page + 1);
    }
  });
  // Mobile Safari can skip the synthesized click on text and other non-controls.
  // Leave links, pinch-zoom and native buttons to the browser.
  document.addEventListener('touchstart', e => {
    pointer = e.touches.length === 1 && !busy && !e.target.closest('a,button') ? e.touches[0] : null;
  }, {passive:true});
  document.addEventListener('touchcancel', () => { pointer = null; }, {passive:true});
  document.addEventListener('touchend', e => {
    if (!pointer || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - pointer.clientX;
    const dy = e.changedTouches[0].clientY - pointer.clientY;
    pointer = null;
    const swipe = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)*1.5;
    if (swipe || Math.hypot(dx,dy) < 14) {
      if (e.cancelable) e.preventDefault();
      go(page + (swipe && dx > 0 ? -1 : 1));
    }
  }, {passive:false});
})();
