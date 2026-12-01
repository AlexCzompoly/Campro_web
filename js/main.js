(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: pozadie po scrolle ---------- */
  var header = document.getElementById('header');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobilné menu ---------- */
  var burger = document.querySelector('.burger');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    burger.setAttribute('aria-label', open ? 'Otvoriť menu' : 'Zavrieť menu');
    header.classList.toggle('menu-open', !open);
  });
  document.querySelectorAll('.mobile-nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      burger.setAttribute('aria-expanded', 'false');
      header.classList.remove('menu-open');
    });
  });

  /* ---------- Hero slideshow + jemný parallax ---------- */
  var slides = document.querySelectorAll('.hero__slides img');
  var current = 0;
  if (slides.length > 1 && !reduceMotion) {
    setInterval(function () {
      slides[current].classList.remove('is-active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('is-active');
    }, 5000);
  }
  var slidesWrap = document.querySelector('.hero__slides');
  if (slidesWrap && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < window.innerHeight) slidesWrap.style.transform = 'translateY(' + y * 0.25 + 'px)';
    }, { passive: true });
  }

  /* ---------- Partneri marquee: zdvojenie loga pre plynulú slučku ---------- */
  var track = document.querySelector('.partners__track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- FAQ: plynulé otváranie / zatváranie ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var summary = item.querySelector('summary');
    var body = item.querySelector('p');
    if (!summary || !body || reduceMotion || !body.animate) return;
    var anim = null;
    summary.addEventListener('click', function (e) {
      e.preventDefault();
      if (anim) anim.cancel();
      body.style.overflow = 'hidden';
      var opts = { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)' };
      if (!item.open || item.classList.contains('is-closing')) {
        item.classList.remove('is-closing');
        item.open = true;
        var h = body.offsetHeight;
        anim = body.animate([
          { height: '0px', paddingBottom: '0px', opacity: 0, transform: 'translateY(-6px)' },
          { height: h + 'px', paddingBottom: '20px', opacity: 1, transform: 'none' }
        ], opts);
      } else {
        item.classList.add('is-closing');
        anim = body.animate([
          { height: body.offsetHeight + 'px', paddingBottom: '20px', opacity: 1 },
          { height: '0px', paddingBottom: '0px', opacity: 0 }
        ], opts);
        anim.onfinish = function () { item.open = false; item.classList.remove('is-closing'); };
      }
      anim.addEventListener('finish', function () { body.style.overflow = ''; anim = null; });
    });
  });

  /* ---------- Rok vo footeri ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
