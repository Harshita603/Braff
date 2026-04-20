document.addEventListener('DOMContentLoaded', function () {

  /* =============================================
     DATA
  ============================================= */
  const consultationData = {
    'A-D': ['Berkeley', 'Brentwood', 'Canoga Park', 'Cathedral City', 'Chino', 'Chula Vista', 'Citrus Heights', 'Claremont', 'Corona', 'Downey'],
    'E-H': ['El Monte', 'Encino', 'Escondido', 'Fullerton', 'Gardena', 'Glendale', 'Hacienda Heights', 'Hawthorne'],
    'I-L': ['Inglewood', 'Irvine', 'La Habra', 'La Mesa', 'La Quinta', 'Laguna Beach', 'Lancaster', 'Long Beach'],
    'M-P': ['Malibu', 'Manhattan Beach', 'Mission Viejo', 'Monterey Park', 'Newport Beach', 'Norwalk', 'Ontario', 'Pasadena'],
    'Q-T': ['Quincy', 'Rialto', 'Riverside', 'Sacramento', 'San Bernardino', 'San Diego', 'San Francisco', 'Torrance'],
    'U-Z': ['Upland', 'Valencia', 'Venice', 'Victorville', 'Whittier', 'Yorba Linda', 'Yucca Valley', 'Zamora']
  };

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  /* =============================================
     MOBILE DRAWER
  ============================================= */
  const overlay    = document.getElementById('mobile-overlay');
  const backdrop   = document.getElementById('overlay-backdrop');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const closeBtn   = document.getElementById('drawer-close');

  function openDrawer()  {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (closeBtn)     closeBtn.addEventListener('click', closeDrawer);
  if (backdrop)     backdrop.addEventListener('click', closeDrawer);

  /* close drawer on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ── Drawer accordion items (About, Practice Areas, Consultation) ── */
  document.querySelectorAll('.drawer-item > button.drawer-item-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item   = btn.parentElement;
      var isOpen = item.classList.contains('open');

      /* close all other open items */
      document.querySelectorAll('.drawer-item.open').forEach(function (i) {
        i.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Drawer consultation sub-groups ── */
  document.querySelectorAll('.drawer-group').forEach(function (group) {
    var toggle   = group.querySelector('.drawer-group-toggle');
    var key      = group.getAttribute('data-group');
    var citiesEl = group.querySelector('.drawer-cities');

    /* populate city links */
    if (citiesEl && consultationData[key]) {
      citiesEl.innerHTML = consultationData[key]
        .map(function (city) { return '<a href="#">' + city + '</a>'; })
        .join('');
    }

    toggle.addEventListener('click', function () {
      var isOpen = group.classList.contains('open');

      /* close other open groups */
      document.querySelectorAll('.drawer-group.open').forEach(function (g) {
        g.classList.remove('open');
      });

      if (!isOpen) group.classList.add('open');
    });
  });

  /* =============================================
     DESKTOP — Consultation groups (click to open)
  ============================================= */
  document.querySelectorAll('.consultation-group').forEach(function (group) {
    var toggle   = group.querySelector('.group-toggle');
    var key      = group.getAttribute('data-group');
    var citiesEl = group.querySelector('.cities-list');

    toggle.addEventListener('click', function () {
      var isOpen = group.classList.contains('open');

      /* close all open groups first */
      document.querySelectorAll('.consultation-group.open').forEach(function (g) {
        g.classList.remove('open');
        var c = g.querySelector('.caret');
        if (c) { c.classList.remove('fa-caret-up'); c.classList.add('fa-caret-down'); }
      });

      if (!isOpen) {
        group.classList.add('open');
        var caret = toggle.querySelector('.caret');
        if (caret) { caret.classList.remove('fa-caret-down'); caret.classList.add('fa-caret-up'); }

        /* lazy-populate cities */
        if (citiesEl && citiesEl.children.length === 0 && consultationData[key]) {
          citiesEl.innerHTML = consultationData[key]
            .map(function (city) { return '<a href="#">' + city + '</a>'; })
            .join('');

          /* city link click */
          citiesEl.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function (e) {
              citiesEl.querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
              link.classList.add('active');
              if ((link.getAttribute('href') || '').startsWith('#')) e.preventDefault();
            });
          });
        }
      }
    });
  });

  /* =============================================
     DESKTOP — Practice Areas (touch devices)
  ============================================= */
  if (isTouch) {
    var practiceBtn  = document.getElementById('practice-btn');
    var practiceMenu = document.getElementById('practice-menu');

    if (practiceBtn && practiceMenu) {
      practiceBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var isVisible = practiceMenu.style.display === 'block';
        practiceMenu.style.display = isVisible ? 'none' : 'block';
      });

      document.addEventListener('click', function (e) {
        if (!practiceMenu.contains(e.target) && !practiceBtn.contains(e.target)) {
          practiceMenu.style.display = 'none';
        }
      });
    }
  }

  /* =============================================
     DESKTOP — Active states
  ============================================= */

  /* About dropdown rows */
  document.querySelectorAll('.dropdown.simple .dropdown-row a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      document.querySelectorAll('.dropdown.simple .dropdown-row').forEach(function (r) {
        r.classList.remove('active');
      });
      link.closest('.dropdown-row').classList.add('active');
      if ((link.getAttribute('href') || '').startsWith('#')) e.preventDefault();
    });
  });

  /* Practice Areas links */
  document.querySelectorAll('.practice-row a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      document.querySelectorAll('.practice-row a').forEach(function (a) {
        a.classList.remove('active');
      });
      link.classList.add('active');
      if ((link.getAttribute('href') || '').startsWith('#')) e.preventDefault();
    });
  });

});
