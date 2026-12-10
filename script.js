/* Satwik Shreshth | Portfolio scripts */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    var footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    /* ---------- Scroll-to-top button ---------- */
    var scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
      window.addEventListener('scroll', function () {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
      }, { passive: true });
      scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ---------- Mobile nav ---------- */
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var mobileNav = document.getElementById('mobileNav');
    function closeNav() {
      if (mobileNav) mobileNav.classList.remove('open');
      if (mobileMenuBtn) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
    if (mobileMenuBtn && mobileNav) {
      mobileMenuBtn.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('open');
        mobileMenuBtn.innerHTML = open
          ? '<i class="fas fa-xmark" aria-hidden="true"></i>'
          : '<i class="fas fa-bars" aria-hidden="true"></i>';
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
          closeNav();
        }
      });
      // Close on link click
      mobileNav.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', closeNav);
      });
    }

    /* ---------- Active nav link highlighting ---------- */
    function setActiveNavLink() {
      var path = window.location.pathname.split('/').pop() || 'index.html';
      document.querySelectorAll('.nav-link').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === path || (path === '' && href === 'index.html')) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }
    setActiveNavLink();

    /* ---------- Project filters ---------- */
    var projectFilters = document.getElementById('projectFilters');
    if (projectFilters) {
      projectFilters.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        projectFilters.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        var filter = btn.dataset.filter;
        document.querySelectorAll('.project-card, .research-card').forEach(function (card) {
          var types = card.dataset.types || '';
          var match = filter === 'all' || types.split(',').some(function (t) { return t.trim() === filter; });
          card.style.display = match ? '' : 'none';
        });
      });
    }

    /* ---------- Lightbox for result galleries ---------- */
    var thumbs = Array.prototype.slice.call(document.querySelectorAll('.gallery-thumb'));
    if (thumbs.length) {
      var lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Image viewer');
      lightbox.innerHTML =
        '<figure class="lightbox-figure"><img alt=""><figcaption class="lightbox-caption"></figcaption></figure>' +
        '<button type="button" class="lightbox-btn lightbox-close" aria-label="Close"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
        '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>' +
        '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next image"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>' +
        '<span class="lightbox-counter" aria-hidden="true"></span>';
      document.body.appendChild(lightbox);

      var lbImg = lightbox.querySelector('img');
      var lbCaption = lightbox.querySelector('.lightbox-caption');
      var lbCounter = lightbox.querySelector('lightbox-counter');
      var currentGroup = [], currentIdx = 0, lastFocus = null;

      function showAt(idx) {
        currentIdx = (idx + currentGroup.length) % currentGroup.length;
        var t = currentGroup[currentIdx];
        var img = t.querySelector('img');
        lbImg.src = t.getAttribute('href') || (img && img.src) || '';
        lbImg.alt = img ? img.alt : '';
        lbCaption.textContent = t.getAttribute('data-caption') || (img ? img.alt : '');
        lbCounter.textContent = currentGroup.length > 1 ? (currentIdx + 1) + ' / ' + currentGroup.length : '';
      }
      function openLightbox(thumb) {
        var group = thumb.getAttribute('data-gallery');
        currentGroup = group
          ? thumbs.filter(function (t) { return t.getAttribute('data-gallery') === group; })
          : [thumb];
        lastFocus = document.activeElement;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        showAt(currentGroup.indexOf(thumb));
        lightbox.querySelector('.lightbox-close').focus();
      }
      function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        lbImg.src = '';
        if (lastFocus) lastFocus.focus();
      }
      thumbs.forEach(function (t) {
        t.addEventListener('click', function (e) { e.preventDefault(); openLightbox(t); });
      });
      lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
      lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { showAt(currentIdx - 1); });
      lightbox.querySelector('.lightbox-next').addEventListener('click', function () { showAt(currentIdx + 1); });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.classList.contains('lightbox-figure')) closeLightbox();
      });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showAt(currentIdx - 1);
        else if (e.key === 'ArrowRight') showAt(currentIdx + 1);
      });
    }

    /* ---------- Contact form (FormSubmit, no backend) ---------- */
    var contactForm = document.getElementById('contactForm');
    var formStatus = document.getElementById('formStatus');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim();
        var subject = document.getElementById('subject').value.trim();
        var message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
          if (formStatus) { formStatus.textContent = 'Please fill in all fields.'; formStatus.style.color = '#b42318'; }
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (formStatus) { formStatus.textContent = 'Please enter a valid email address.'; formStatus.style.color = '#b42318'; }
          return;
        }

        var submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        if (formStatus) { formStatus.textContent = 'Sending your message...'; formStatus.style.color = ''; }

        fetch('https://formsubmit.co/ajax/satwikshreshth2002@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name: name, email: email, _subject: 'Portfolio contact: ' + subject, message: message })
        }).then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          return res.json();
        }).then(function () {
          contactForm.reset();
          if (formStatus) { formStatus.textContent = 'Message sent. I will get back to you within a day.'; formStatus.style.color = ''; }
        }).catch(function () {
          if (formStatus) {
            formStatus.textContent = 'The message could not be sent right now. Please email me directly at satwikshreshth2002@gmail.com.';
            formStatus.style.color = '#b42318';
          }
        }).then(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
      });
    }

    /* ---------- Smooth scroll for anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var headerOffset = 80;
          var elementPosition = target.getBoundingClientRect().top;
          var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      });
    });
  });
})();