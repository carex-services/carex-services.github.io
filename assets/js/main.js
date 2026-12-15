/**
* Template Name: QuickStart
* Template URL: https://bootstrapmade.com/quickstart-bootstrap-startup-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-expanded', document.body.classList.contains('mobile-nav-active'));
  }
  mobileNavToggleBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      mobileNavToogle();
    }
  });
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  /* Load the slider files only when a slider is actually showing on the page */
  window.addEventListener("load", function() {
    const visible = [...document.querySelectorAll(".init-swiper")].some(el => el.offsetParent !== null);
    if (!visible) return;
    if (typeof Swiper !== "undefined") return initSwiper();
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "assets/vendor/swiper/swiper-bundle.min.css";
    const script = document.createElement("script");
    script.src = "assets/vendor/swiper/swiper-bundle.min.js";
    script.onload = initSwiper;
    document.head.append(style, script);
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Referral and careers forms: check email and phone, then send
   */
  document.querySelectorAll('.ajax-form').forEach((form) => {
    const note = form.querySelector('.form-note');
    const email = form.elements['email'];
    const phone = form.elements['phone'];
    const digits = () => phone.value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    const checkEmail = () => {
      const ok = !email.value || /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(email.value.trim());
      email.setCustomValidity(ok ? '' : 'Please enter a full email address, like name@example.com');
    };
    const checkPhone = () => {
      const ok = !phone.value.trim() || (digits().length === 10 && !/[a-z]/i.test(phone.value));
      phone.setCustomValidity(ok ? '' : 'Please enter a 10-digit phone number, like (651) 555-0123');
    };
    email.addEventListener('input', checkEmail);
    phone.addEventListener('input', checkPhone);
    phone.addEventListener('change', () => {
      checkPhone();
      if (phone.value.trim() && phone.validity.valid) {
        phone.value = digits().replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
      }
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const button = form.querySelector('button[type=submit]');
      button.disabled = true;
      note.textContent = 'Sending...';
      try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
        if (!response.ok) throw new Error('not sent');
        note.textContent = form.dataset.done;
        form.reset();
      } catch (err) {
        note.textContent = 'That did not go through. Please try again, or call 507-573-2516.';
      }
      button.disabled = false;
    });
  });

  /**
   * Moving drawings: rest while off screen, and stop when the visitor presses Pause
   */
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('offscreen', !entry.isIntersecting));
    }, { rootMargin: '100px' });
    document.querySelectorAll('.scene').forEach((scene) => watcher.observe(scene));
  }

  const motionToggle = document.querySelector('.motion-toggle');
  if (motionToggle) {
    const setPaused = (paused) => {
      document.body.classList.toggle('motion-paused', paused);
      motionToggle.textContent = paused ? 'Play motion' : 'Pause motion';
    };
    try { setPaused(localStorage.getItem('motionPaused') === 'true'); } catch (err) { /* storage unavailable */ }
    motionToggle.addEventListener('click', () => {
      const paused = !document.body.classList.contains('motion-paused');
      setPaused(paused);
      try { localStorage.setItem('motionPaused', paused); } catch (err) { /* storage unavailable */ }
    });
  }

})();