/* =========================================
   SUNRIDGE ACADEMY — script.js
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════
     1. ANNOUNCEMENT BAR — close button
     ══════════════════════════════════════ */
  const annBar   = document.getElementById('announcementBar');
  const annClose = document.getElementById('annClose');
  if (annClose) {
    annClose.addEventListener('click', () => {
      annBar.style.height = '0';
      annBar.style.overflow = 'hidden';
      annBar.style.transition = 'height .4s ease';
    });
  }


  /* ══════════════════════════════════════
     2. NAVBAR — scroll effect & active
     ══════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightNav();
    toggleBackToTop();
  }, { passive: true });

  function highlightNav() {
    const sections = document.querySelectorAll('section[id], section.hero');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id || 'home';
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }


  /* ══════════════════════════════════════
     3. HAMBURGER / MOBILE MENU
     ══════════════════════════════════════ */
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobileMenu');
  const mobileOverlay= document.getElementById('mobileOverlay');
  const mobileClose  = document.getElementById('mobileClose');

  function openMobileMenu() {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMobileMenu);
  mobileClose.addEventListener('click', closeMobileMenu);
  mobileOverlay.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mm-link').forEach(l => l.addEventListener('click', closeMobileMenu));


  /* ══════════════════════════════════════
     4. SMOOTH SCROLL
     ══════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ══════════════════════════════════════
     5. INTERSECTION OBSERVER — reveal
     ══════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObs.observe(el));


  /* ══════════════════════════════════════
     6. HERO — counter animation
     ══════════════════════════════════════ */
  const counters = document.querySelectorAll('.hstat-n[data-target]');
  let countersStarted = false;

  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = +counter.dataset.target;
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          counter.textContent = Math.floor(current);
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          }
        }, 16);
      });
    }
  }, { threshold: 0.3 });

  const heroSection = document.querySelector('.hero');
  if (heroSection) heroObserver.observe(heroSection);

  // Stagger hero reveal
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12 + 0.1}s`;
    setTimeout(() => el.classList.add('visible'), 300 + i * 120);
  });


  /* ══════════════════════════════════════
     7. LOGIN MODAL
     ══════════════════════════════════════ */
  const loginModal = document.getElementById('loginModal');
  const modalClose = document.getElementById('modalClose');

  function openLoginModal() {
    loginModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLoginModal() {
    loginModal.classList.remove('open');
    document.body.style.overflow = '';
    // Reset form
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('loginSuccess').classList.add('hidden');
    document.getElementById('loginForm').reset();
    document.getElementById('emailErr').textContent = '';
    document.getElementById('passErr').textContent = '';
  }

  document.getElementById('loginBtn').addEventListener('click', openLoginModal);
  document.getElementById('loginBtnM').addEventListener('click', () => { closeMobileMenu(); openLoginModal(); });
  document.getElementById('footerLogin').addEventListener('click', openLoginModal);
  document.getElementById('qlLogin').addEventListener('click', openLoginModal);
  modalClose.addEventListener('click', closeLoginModal);
  loginModal.addEventListener('click', e => { if (e.target === loginModal) closeLoginModal(); });

  // Apply from login link
  document.getElementById('applyFromLogin').addEventListener('click', () => {
    closeLoginModal();
    setTimeout(() => {
      const el = document.getElementById('apply');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  });

  // Login tabs
  document.querySelectorAll('.ltab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ltab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Toggle password visibility
  const togglePass = document.getElementById('togglePass');
  const loginPass  = document.getElementById('loginPass');
  if (togglePass) {
    togglePass.addEventListener('click', () => {
      const isText = loginPass.type === 'text';
      loginPass.type = isText ? 'password' : 'text';
      togglePass.querySelector('i').className = isText ? 'fas fa-eye' : 'fas fa-eye-slash';
    });
  }

  // Login form submission
  const loginForm    = document.getElementById('loginForm');
  const loginSuccess = document.getElementById('loginSuccess');

  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      const email = document.getElementById('loginEmail');
      const pass  = document.getElementById('loginPass');
      const emailErr = document.getElementById('emailErr');
      const passErr  = document.getElementById('passErr');

      emailErr.textContent = '';
      passErr.textContent  = '';
      email.classList.remove('error');
      pass.classList.remove('error');

      if (!email.value.trim()) {
        emailErr.textContent = 'Please enter your email or student ID.';
        email.classList.add('error');
        valid = false;
      }
      if (!pass.value.trim()) {
        passErr.textContent = 'Please enter your password.';
        pass.classList.add('error');
        valid = false;
      }
      if (!valid) return;

      const btn = document.getElementById('loginSubmit');
      btn.querySelector('span').textContent = 'Signing in...';
      btn.disabled = true;

      setTimeout(() => {
        loginForm.classList.add('hidden');
        loginSuccess.classList.remove('hidden');
        setTimeout(closeLoginModal, 3000);
      }, 1500);
    });
  }


  /* ══════════════════════════════════════
     8. GRADE TABS — ACADEMICS
     ══════════════════════════════════════ */
  const gradeData = {
    k2: {
      title: 'Kindergarten – 2nd Grade',
      sub: 'Early Childhood Foundation Years (Ages 5–8)',
      subjects: ['Reading & Phonics', 'Writing Basics', 'Math Foundations', 'Science Discovery', 'Social Studies', 'Art & Music', 'Physical Education', 'Social-Emotional Learning'],
      note: 'Our K–2 classrooms are designed to be warm, engaging spaces where children learn through play, exploration, and hands-on activities. Small class sizes (max 20 students) ensure individual attention for every learner.'
    },
    35: {
      title: '3rd – 5th Grade',
      sub: 'Intermediate Learning Years (Ages 8–11)',
      subjects: ['Advanced Literacy', 'Mathematics & Fractions', 'Earth & Life Science', 'U.S. History', 'Spanish Language', 'Introduction to Coding', 'Band & Orchestra', 'Library & Research Skills'],
      note: 'Students in grades 3–5 deepen critical thinking and begin to specialize in areas of interest. Project-based learning, science labs, and student-led discussions build confidence and academic rigor.'
    },
    68: {
      title: '6th – 8th Grade',
      sub: 'Middle School Years (Ages 11–14)',
      subjects: ['English Language Arts', 'Pre-Algebra / Algebra', 'Biology & Chemistry', 'World History & Civics', 'Spanish / Mandarin / French', 'Computer Science & Robotics', 'Electives (Art, Drama, Band)', 'Health & PE'],
      note: 'Our middle school program prepares students for high school with departmentalized teaching, honor sections, and enrichment opportunities. Students build leadership skills through student government, clubs, and community service.'
    }
  };

  const gradeContent = document.getElementById('gradeContent');

  function renderGradeContent(key) {
    const d = gradeData[key];
    gradeContent.style.opacity = '0';
    setTimeout(() => {
      gradeContent.innerHTML = `
        <h3>${d.title}</h3>
        <p class="gc-sub">${d.sub}</p>
        <div class="gc-subjects">
          ${d.subjects.map(s => `<span class="gc-tag">${s}</span>`).join('')}
        </div>
        <p class="gc-note">${d.note}</p>
      `;
      gradeContent.style.opacity = '1';
      gradeContent.style.transition = 'opacity .3s';
    }, 200);
  }

  document.querySelectorAll('.gtab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gtab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderGradeContent(tab.dataset.grade);
    });
  });

  renderGradeContent('k2'); // default


  /* ══════════════════════════════════════
     9. DAILY SCHEDULE
     ══════════════════════════════════════ */
  const schedules = {
    k2: [
      { time: '8:00 AM', name: 'Morning Arrival & Circle Time', detail: 'Greeting routines, calendar, weather, show & tell', icon: '☀️', type: 'special' },
      { time: '8:30 AM', name: 'Reading & Language Arts', detail: 'Phonics, read-alouds, writing practice', icon: '📖' },
      { time: '9:30 AM', name: 'Mathematics', detail: 'Number sense, addition, subtraction, patterns', icon: '🔢' },
      { time: '10:30 AM', name: 'Morning Recess', detail: '20-minute supervised outdoor play', icon: '⛳', type: 'special' },
      { time: '10:50 AM', name: 'Science & Social Studies', detail: 'Hands-on exploration, community and nature themes', icon: '🔬' },
      { time: '11:50 AM', name: 'Lunch & Outdoor Play', detail: 'Hot lunch available · Supervised recess', icon: '🍱', type: 'lunch' },
      { time: '12:50 PM', name: 'Art / Music / PE', detail: 'Rotating specials — enrichment & movement', icon: '🎨' },
      { time: '1:40 PM', name: 'Story Time & Reading Centers', detail: 'Independent reading, guided groups, listening stations', icon: '📚' },
      { time: '2:20 PM', name: 'Review, Pack-Up & Dismissal', detail: 'Homework folders, end-of-day reflection', icon: '🎒', type: 'special' },
      { time: '2:30 PM', name: 'Dismissal', detail: 'Bus riders depart · Parent pick-up', icon: '🚌', type: 'special' }
    ],
    35: [
      { time: '8:00 AM', name: 'Morning Advisory', detail: 'Attendance, announcements, daily goals', icon: '📋', type: 'special' },
      { time: '8:20 AM', name: 'English Language Arts', detail: 'Reading comprehension, writing, grammar', icon: '✏️' },
      { time: '9:20 AM', name: 'Mathematics', detail: 'Fractions, multiplication, word problems', icon: '➗' },
      { time: '10:20 AM', name: 'Recess', detail: '15 minutes supervised outdoor break', icon: '⛹️', type: 'special' },
      { time: '10:35 AM', name: 'Science', detail: 'Lab-based experiments, earth & life science', icon: '🧪' },
      { time: '11:25 AM', name: 'Social Studies', detail: 'U.S. History, geography, map skills', icon: '🗺️' },
      { time: '12:10 PM', name: 'Lunch & Recess', detail: 'Hot lunch available · Outdoor recreation', icon: '🍱', type: 'lunch' },
      { time: '1:05 PM', name: 'Specials Block', detail: 'Spanish, Computer Lab, PE, Art, Music (rotating)', icon: '🌍' },
      { time: '2:00 PM', name: 'Independent Reading / Project Time', detail: 'SSR, research projects, enrichment', icon: '📖' },
      { time: '2:30 PM', name: 'Dismissal', detail: 'Bus riders depart · Parent pick-up', icon: '🚌', type: 'special' }
    ],
    68: [
      { time: '7:50 AM', name: 'Period 1 — Math / Pre-Algebra', detail: 'Core mathematics, problem solving', icon: '📐' },
      { time: '8:45 AM', name: 'Period 2 — English Language Arts', detail: 'Literature analysis, essay writing, vocabulary', icon: '📝' },
      { time: '9:40 AM', name: 'Period 3 — Science', detail: 'Biology, Earth Science, Chemistry labs', icon: '⚗️' },
      { time: '10:35 AM', name: 'Nutrition Break', detail: '15-minute snack and movement break', icon: '🍎', type: 'special' },
      { time: '10:50 AM', name: 'Period 4 — Social Studies / History', detail: 'World history, civics, current events', icon: '🌐' },
      { time: '11:45 AM', name: 'Period 5 — World Language', detail: 'Spanish, Mandarin, or French', icon: '🗣️' },
      { time: '12:30 PM', name: 'Lunch & Free Period', detail: 'Hot lunch available · Open campus areas', icon: '🍱', type: 'lunch' },
      { time: '1:20 PM', name: 'Period 6 — Elective', detail: 'CS & Robotics, Art Studio, Drama, Band', icon: '🎭' },
      { time: '2:10 PM', name: 'Period 7 — PE / Health', detail: 'Physical fitness, team sports, wellness curriculum', icon: '⚽' },
      { time: '3:00 PM', name: 'Dismissal', detail: 'Bus riders depart · After-school programs begin', icon: '🚌', type: 'special' }
    ]
  };

  const timeline = document.getElementById('scheduleTimeline');

  function renderSchedule(key) {
    const items = schedules[key];
    timeline.style.opacity = '0';
    setTimeout(() => {
      timeline.innerHTML = items.map(item => `
        <div class="sched-item ${item.type || ''}">
          <div class="sched-time">${item.time}</div>
          <div class="sched-icon">${item.icon}</div>
          <div class="sched-info">
            <div class="sched-name">${item.name}</div>
            <div class="sched-detail">${item.detail}</div>
          </div>
        </div>
      `).join('');
      timeline.style.opacity = '1';
      timeline.style.transition = 'opacity .35s';
    }, 200);
  }

  document.querySelectorAll('.sbtn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sbtn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule(btn.dataset.sched);
    });
  });

  renderSchedule('k2'); // default


  /* ══════════════════════════════════════
     10. MINI CALENDAR
     ══════════════════════════════════════ */
  const schoolEvents = [
    { month: 2, day: 8,  title: 'Spring Open House',        cat: 'Admissions', color: '#EA580C' },
    { month: 2, day: 14, title: 'Pi Day Celebration',        cat: 'Academic',   color: '#7C3AED' },
    { month: 2, day: 20, title: 'Student Art Show Opens',    cat: 'Arts',       color: '#2563EB' },
    { month: 2, day: 31, title: 'Science Fair Entries Due',  cat: 'Science',    color: '#16A34A' },
    { month: 3, day: 4,  title: 'Spring Break Begins',       cat: 'Holiday',    color: '#DC2626' },
    { month: 3, day: 21, title: 'Classes Resume',            cat: 'Academic',   color: '#16A34A' },
    { month: 3, day: 28, title: 'Parent-Teacher Conferences',cat: 'School',     color: '#7C3AED' },
    { month: 4, day: 5,  title: 'Annual Science Fair',       cat: 'Science',    color: '#16A34A' },
    { month: 4, day: 15, title: 'Field Day',                 cat: 'Athletics',  color: '#EA580C' },
    { month: 4, day: 30, title: 'Spring Showcase — Arts Night',cat: 'Arts',     color: '#2563EB' }
  ];

  let calDate = new Date();
  const calDays      = document.getElementById('calDays');
  const calMonthYear = document.getElementById('calMonthYear');
  const eventsList   = document.getElementById('eventsList');

  function renderCalendar() {
    const year  = calDate.getFullYear();
    const month = calDate.getMonth();
    calMonthYear.textContent = calDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    // Events this month (0-indexed match)
    const eventsThisMonth = schoolEvents.filter(e => e.month === month);

    calDays.innerHTML = '';
    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      const d = document.createElement('div');
      d.className = 'cal-day empty';
      calDays.appendChild(d);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day';
      cell.textContent = d;
      if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
        cell.classList.add('today');
      }
      const hasEv = eventsThisMonth.some(e => e.day === d);
      if (hasEv) cell.classList.add('has-event');
      calDays.appendChild(cell);
    }
  }

  function renderEvents() {
    // Show next 6 upcoming events
    const today  = new Date();
    const future = schoolEvents
      .map(e => {
        const d = new Date(today.getFullYear(), e.month, e.day);
        return { ...e, date: d };
      })
      .filter(e => e.date >= today)
      .sort((a, b) => a.date - b.date)
      .slice(0, 6);

    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    eventsList.innerHTML = future.map(e => `
      <div class="event-item">
        <div class="event-date" style="background:${e.color}">
          <span class="ev-day">${String(e.day).padStart(2, '0')}</span>
          <span class="ev-month">${monthNames[e.month]}</span>
        </div>
        <div class="event-info">
          <h4>${e.title}</h4>
          <p>${e.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <span class="ev-tag" style="background:${e.color}22;color:${e.color}">${e.cat}</span>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('calPrev').addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() - 1);
    renderCalendar();
  });
  document.getElementById('calNext').addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() + 1);
    renderCalendar();
  });

  renderCalendar();
  renderEvents();


  /* ══════════════════════════════════════
     11. GALLERY FILTERS
     ══════════════════════════════════════ */
  document.querySelectorAll('.gf').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gf').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.g-item').forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        if (show) {
          item.classList.remove('hidden-item');
          item.style.animation = 'fadeIn .4s ease';
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });


  /* ══════════════════════════════════════
     12. TESTIMONIALS SLIDER
     ══════════════════════════════════════ */
  const tesTrack = document.getElementById('tesTrack');
  const tesDots  = document.getElementById('tesDots');
  const tesPrev  = document.getElementById('tesPrev');
  const tesNext  = document.getElementById('tesNext');

  if (tesTrack) {
    const cards = tesTrack.querySelectorAll('.tes-card');
    let current = 0;
    let autoInterval;

    const getVisible = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const totalSlides = () => Math.max(1, cards.length - getVisible() + 1);

    function buildDots() {
      tesDots.innerHTML = '';
      for (let i = 0; i < totalSlides(); i++) {
        const d = document.createElement('button');
        d.className = 'tes-dot' + (i === current ? ' active' : '');
        d.addEventListener('click', () => { goTo(i); resetAuto(); });
        tesDots.appendChild(d);
      }
    }

    function updateDots() {
      tesDots.querySelectorAll('.tes-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function goTo(idx) {
      const maxIdx = totalSlides() - 1;
      current = Math.max(0, Math.min(idx, maxIdx));
      const cardW = cards[0].offsetWidth + 24; // 1.5rem gap ≈ 24px
      tesTrack.style.transform = `translateX(-${current * cardW}px)`;
      updateDots();
    }

    function resetAuto() {
      clearInterval(autoInterval);
      autoInterval = setInterval(() => goTo(current + 1 >= totalSlides() ? 0 : current + 1), 5000);
    }

    tesPrev.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    tesNext.addEventListener('click', () => { goTo(current + 1 >= totalSlides() ? 0 : current + 1); resetAuto(); });

    buildDots();
    resetAuto();

    let rTimer;
    window.addEventListener('resize', () => {
      clearTimeout(rTimer);
      rTimer = setTimeout(() => { current = 0; buildDots(); goTo(0); }, 200);
    });
  }


  /* ══════════════════════════════════════
     13. APPLY FORM
     ══════════════════════════════════════ */
  const applyForm    = document.getElementById('applyForm');
  const applySuccess = document.getElementById('applySuccess');

  if (applyForm) {
    applyForm.addEventListener('submit', e => {
      e.preventDefault();
      const required = applyForm.querySelectorAll('[required]');
      let valid = true;
      required.forEach(f => {
        f.style.borderColor = '';
        if (!f.value.trim()) { f.style.borderColor = '#DC2626'; valid = false; }
      });
      if (!valid) {
        applyForm.querySelector('[required]').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const btn = document.getElementById('applySubmit');
      btn.querySelector('span').textContent = 'Submitting...';
      btn.disabled = true;
      setTimeout(() => {
        applySuccess.classList.remove('hidden');
        btn.style.display = 'none';
        applyForm.reset();
        applySuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 1800);
    });
  }


  /* ══════════════════════════════════════
     14. CONTACT FORM
     ══════════════════════════════════════ */
  const contactForm    = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const required = contactForm.querySelectorAll('[required]');
      let valid = true;
      required.forEach(f => {
        f.style.borderColor = '';
        if (!f.value.trim()) { f.style.borderColor = '#DC2626'; valid = false; }
      });
      if (!valid) return;

      const btn = document.getElementById('contactSubmit');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        contactSuccess.classList.remove('hidden');
        contactForm.reset();
        btn.textContent = 'Send Message ✉️';
        btn.disabled = false;
        setTimeout(() => contactSuccess.classList.add('hidden'), 6000);
      }, 1500);
    });
  }


  /* ══════════════════════════════════════
     15. FOOTER NEWSLETTER
     ══════════════════════════════════════ */
  const footerNL = document.getElementById('footerNL');
  if (footerNL) {
    footerNL.addEventListener('submit', e => {
      e.preventDefault();
      const btn = footerNL.querySelector('button');
      const inp = footerNL.querySelector('input');
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = '#16A34A';
      inp.value = '';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
        btn.style.background = '';
      }, 3000);
    });
  }


  /* ══════════════════════════════════════
     16. BACK TO TOP
     ══════════════════════════════════════ */
  const backToTop = document.getElementById('backToTop');

  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  /* ══════════════════════════════════════
     17. KEYBOARD ACCESSIBILITY — close modal on Escape
     ══════════════════════════════════════ */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (loginModal.classList.contains('open')) closeLoginModal();
      if (mobileMenu.classList.contains('open')) closeMobileMenu();
    }
  });


  /* ══════════════════════════════════════
     18. INPUT REAL-TIME VALIDATION CLEANUP
     ══════════════════════════════════════ */
  document.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim()) input.style.borderColor = '';
    });
  });

}); // end DOMContentLoaded