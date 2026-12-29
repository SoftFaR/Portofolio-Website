/* Home page: journey and skills data, work filters, live preview, Lab teaser and hero choreography.
   Selected work is plain HTML in index.html; the inquiry form lives in contact.js. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const canAnimate = () => Boolean(window.gsap) && !reduceQuery.matches && document.documentElement.classList.contains('motion');
  const PROFILE_URL = 'https://github.com/s0ftspace-dev';

  const SKILLS = [
    {
      cat: 'Frontend Development', icon: 'fa-code', items: [
        { name: 'HTML5', icon: 'fa-brands fa-html5', level: 'In practice', text: 'Semantic structure, accessible markup and page architecture.', ex: { label: 'SoftSpace and Masjid Al-Qalam' } },
        { name: 'CSS3', icon: 'fa-brands fa-css3-alt', level: 'In practice', text: 'Custom properties, layout systems, responsive styling and motion.', ex: { label: 'SoftSpace design system' } },
        { name: 'JavaScript', icon: 'fa-brands fa-js', level: 'In practice', text: 'Vanilla JavaScript for interface behaviour, data rendering and browser APIs.', ex: { label: 'SoftSpace and Arunika Perfume' } },
        { name: 'TypeScript', icon: 'fa-solid fa-code', level: 'Exploring', text: 'A typed layer for making larger JavaScript projects easier to maintain.' },
        { name: 'React', icon: 'fa-brands fa-react', level: 'Exploring', text: 'Component-based UI development for interactive web interfaces.' },
        { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', level: 'Exploring', text: 'Utility-first styling as an alternative workflow to hand-written CSS.' },
        { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', level: 'In practice', text: 'A component and grid toolkit for building consistent layouts.', ex: { label: 'JelajahNusa case study', href: 'work/jelajahnusa.html' } },
        { name: 'GSAP', icon: 'fa-solid fa-bezier-curve', level: 'In practice', text: 'Timeline-based motion and scroll-triggered animation with ScrollTrigger.' }
      ]
    },
    {
      cat: 'Backend Development', icon: 'fa-server', items: [
        { name: 'PHP', icon: 'fa-brands fa-php', level: 'Exploring', text: 'Server-side scripting for dynamic web pages and form-driven projects.' },
        { name: 'Laravel', icon: 'fa-brands fa-laravel', level: 'Exploring', text: 'A PHP framework for structured routing, application logic and server-rendered experiences.' },
        { name: 'Node.js', icon: 'fa-brands fa-node-js', level: 'Exploring', text: 'JavaScript runtime for tooling and server-side development.' },
        { name: 'REST API', icon: 'fa-solid fa-arrows-rotate', level: 'Exploring', text: 'A common interface pattern for exchanging data between services.' }
      ]
    },
    {
      cat: 'Programming Languages', icon: 'fa-terminal', items: [
        { name: 'Python', icon: 'fa-brands fa-python', level: 'Practicing', text: 'Small tools, programming exercises and experiments outside the browser.' },
        { name: 'C / C++', icon: 'fa-solid fa-microchip', level: 'Practicing', text: 'Programming fundamentals and Arduino-based hardware experiments.' },
        { name: 'SQL', icon: 'fa-solid fa-database', level: 'Exploring', text: 'Query language used to read, organize and update relational data.' }
      ]
    },
    {
      cat: 'Database & Data', icon: 'fa-database', items: [
        { name: 'MySQL', icon: 'fa-solid fa-database', level: 'Exploring', text: 'Relational database commonly paired with PHP and Laravel.' },
        { name: 'PostgreSQL', icon: 'fa-solid fa-database', level: 'Exploring', text: 'Relational database for structured application data.' },
        { name: 'SQLite', icon: 'fa-solid fa-hard-drive', level: 'Exploring', text: 'Lightweight relational database suited to local and embedded projects.' },
        { name: 'MongoDB', icon: 'fa-solid fa-leaf', level: 'Exploring', text: 'Document-oriented data storage for flexible records.' }
      ]
    },
    {
      cat: 'Creative Coding', icon: 'fa-wand-magic-sparkles', items: [
        { name: 'Canvas 2D', icon: 'fa-solid fa-circle-nodes', level: 'In practice', text: 'Pointer-driven simulation, particles and generative drawing without a framework.', ex: { label: 'Swarm Simulation in the Lab', href: 'lab.html#swarm' } },
        { name: 'Web Audio', icon: 'fa-solid fa-wave-square', level: 'In practice', text: 'Browser-generated sound using oscillators, scheduling and audio nodes.', ex: { label: 'Sound Grid in the Lab', href: 'lab.html#sound' } },
        { name: 'SVG', icon: 'fa-solid fa-bezier-curve', level: 'Practicing', text: 'Scalable vector shapes for icons, diagrams and interface details.' },
        { name: 'Three.js', icon: 'fa-solid fa-cube', level: 'Exploring', text: 'A JavaScript library for real-time 3D graphics in the browser.' },
        { name: 'WebGL', icon: 'fa-solid fa-cubes', level: 'Exploring', text: 'Low-level browser graphics API for accelerated visual experiments.' }
      ]
    },
    {
      cat: 'UI & Interface Design', icon: 'fa-pen-ruler', items: [
        { name: 'UI Design', icon: 'fa-solid fa-pen-ruler', level: 'Practicing', text: 'Layout, hierarchy and spacing decided before implementation.' },
        { name: 'Typography', icon: 'fa-solid fa-font', level: 'In practice', text: 'A deliberate type scale pairing expressive display type with readable body copy.' },
        { name: 'Figma', icon: 'fa-brands fa-figma', level: 'Exploring', text: 'Interface exploration, wireframes and visual direction.' },
        { name: 'Accessibility', icon: 'fa-solid fa-universal-access', level: 'Practicing', text: 'Keyboard navigation, semantic structure, contrast and reduced-motion support.' },
        { name: 'Responsive UI', icon: 'fa-solid fa-mobile-screen', level: 'In practice', text: 'Layouts that adapt to different viewport sizes and input methods.' }
      ]
    },
    {
      cat: 'Tools & Workflow', icon: 'fa-diagram-project', items: [
        { name: 'Git', icon: 'fa-brands fa-git-alt', level: 'In practice', text: 'Version control for tracking project changes.' },
        { name: 'GitHub', icon: 'fa-brands fa-github', level: 'In practice', text: 'Code hosting, collaboration and static-site deployment.', ex: { label: 'SoftSpace profile', href: PROFILE_URL } },
        { name: 'VS Code', icon: 'fa-solid fa-code', level: 'In practice', text: 'Daily editor for writing, testing and debugging code.' },
        { name: 'Vite', icon: 'fa-solid fa-bolt', level: 'Exploring', text: 'A fast development server and frontend build tool.' },
        { name: 'DevTools', icon: 'fa-brands fa-chrome', level: 'Practicing', text: 'Browser inspection, responsive testing and performance debugging.' },
        { name: 'AI-assisted workflow', icon: 'fa-solid fa-robot', level: 'In practice', text: 'AI as an assistant for speed; every result is reviewed, tested and corrected by hand.' }
      ]
    }
  ];

  const PAGES = 'https://softfar.github.io/';
  const JOURNEY = [
    {
      year: '2023',
      entries: [
        {
          when: '2023',
          title: 'Learning the foundations',
          text: 'Started with HTML and CSS, then JavaScript. No public repository from this year exists, so this entry records the start without attaching a project to it.',
          meta: 'Start date confirmed by Muhamad Fadil'
        }
      ]
    },
    {
      year: '2024',
      entries: [
        {
          when: 'February 2024',
          milestone: true,
          title: 'First website published',
          text: 'Masjid Al-Qalam, an HTML and CSS site for BQ City, committed end to end in one day. It is the earliest verified public build.',
          links: [['Open Masjid Al-Qalam', PAGES + 'Masjid-Al-Qalam1/']]
        }
      ]
    },
    {
      year: '2025',
      entries: [
        {
          when: 'February to August 2025',
          title: 'Deliberate exercises',
          text: 'Small builds to isolate fundamentals: HTML basics, a personal profile card and responsive card layouts. Alongside them, Arduino experiments in C++ with LEDs, an LCD and an ultrasonic sensor.'
        },
        {
          when: 'August to November 2025',
          title: 'Catalogs and a prayer schedule',
          text: 'Moved from exercises to small applications: a product catalog with JavaScript, a car catalog, and a prayer-time page.',
          links: [['Open Katalog Mobil', PAGES + 'katalog-mobil/'], ['Open Jadwal Sholat', PAGES + 'Jadwal-Solat/']]
        }
      ]
    },
    {
      year: '2026',
      entries: [
        {
          when: 'April to June 2026',
          title: 'A portfolio and a coding camp',
          text: 'Built a personal portfolio over 23 commits, made kicau-cing, and completed a RevoU Coding Camp mini project in JavaScript, CSS and HTML.'
        },
        {
          when: 'October to November 2026',
          title: 'Longer briefs, more pages',
          text: 'Wellora grew from a CSS exercise into a small site. Sertikom became a prototype with four roles and twelve pages, and Arunika Perfume a working shop front.',
          links: [['Read the Wellora case study', 'work/wellora.html'], ['Read the Arunika case study', 'work/arunika-perfume.html']]
        },
        {
          when: '26 November 2026',
          milestone: true,
          title: 'SoftSpace goes online',
          text: 'The studio site was deployed with a Canvas signal field and a Lab for browser experiments. In the same week, JelajahNusa was published as a five-page travel site.',
          links: [['Read the JelajahNusa case study', 'work/jelajahnusa.html'], ['Open the Lab', 'lab.html']]
        },
        {
          when: 'December 2026',
          milestone: true,
          title: 'From pages to decisions',
          text: 'NusaProperti was rebuilt around its listings, and CareConnect centered on logic: scoring a match and explaining the result.',
          links: [['Read the CareConnect case study', 'work/careconnect.html'], ['Read the NusaProperti case study', 'work/nusaproperti.html']]
        }
      ]
    }
  ];

  const h = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (value == null || value === false) return;
      if (key === 'class') el.className = value;
      else if (key === 'text') el.textContent = value;
      else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? '' : value);
    });
    kids.flat().forEach((child) => { if (child) el.append(child); });
    return el;
  };
  const external = (href) => /^https?:/.test(href);

  // ---------- About portrait fallback ----------
  const photo = $('#photo');
  if (photo) {
    const fallback = () => {
      const portrait = photo.parentElement;
      if (!portrait || !photo.isConnected) return;
      photo.removeEventListener('error', fallback);
      portrait.replaceChildren(
        h('span', { class: 'initials', role: 'img', 'aria-label': 'Muhamad Fadil. Portrait image not available.', text: 'MF' }),
        h('span', { class: 'portrait-fallback', text: 'Portrait coming soon' })
      );
    };
    photo.addEventListener('error', fallback, { once: true });
    if (photo.complete && photo.naturalWidth === 0 && photo.getAttribute('src')) fallback();
  }

  // ---------- Journey ----------
  const journeyTrack = $('#journey-track');
  if (journeyTrack) {
    JOURNEY.forEach((group) => {
      const entries = h('ul', { class: 'j-entries' });
      group.entries.forEach((entry) => {
        const links = (entry.links || []).map(([label, href]) => h('a', {
          href,
          target: external(href) ? '_blank' : null,
          rel: external(href) ? 'noopener noreferrer' : null
        }, label, external(href) ? h('span', { class: 'sr', text: ' (opens in a new tab)' }) : null));
        entries.append(h('li', { class: 'j-entry' + (entry.milestone ? ' is-milestone' : '') },
          h('span', { class: 'j-dot', 'aria-hidden': 'true' }),
          h('div', {},
            h('p', { class: 'j-kicker' }, entry.when, entry.milestone ? h('span', { class: 'sr', text: ' (milestone)' }) : null),
            h('h3', { text: entry.title }),
            h('p', { text: entry.text }),
            entry.meta ? h('p', { class: 'j-meta', text: entry.meta }) : null,
            links.length ? h('p', { class: 'j-links' }, links) : null
          )
        ));
      });
      journeyTrack.append(h('li', { class: 'j-year' },
        h('span', { class: 'j-year-num', 'aria-hidden': 'true', text: group.year }),
        h('div', { class: 'j-body' }, h('span', { class: 'j-line', 'aria-hidden': 'true' }), entries)
      ));
    });
  }

  // ---------- Skills ----------
  const icon = (className) => h('i', { class: className, 'aria-hidden': 'true' });
  const skillsRoot = $('#skills-index');
  if (skillsRoot) {
    SKILLS.forEach((group) => {
      const detail = h('div', { class: 'detail', 'aria-live': 'polite' });
      const buttons = [];

      const show = (skill, button) => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        const content = [
          h('p', {}, h('strong', { text: skill.name + ': ' }), skill.text),
          h('p', { class: 'skill-level-line' }, h('span', { class: 'skill-level-label', text: 'Experience' }), h('span', { class: 'skill-level ' + String(skill.level || 'Exploring').toLowerCase().replace(/[^a-z]+/g, '-'), text: skill.level || 'Exploring' }))
        ];
        if (skill.ex) {
          const ref = skill.ex.href
            ? h('a', { href: skill.ex.href, rel: external(skill.ex.href) ? 'noopener noreferrer' : null, target: external(skill.ex.href) ? '_blank' : null, text: skill.ex.label })
            : skill.ex.label;
          content.push(h('p', {}, 'Example: ', ref));
        }
        detail.replaceChildren(...content);
        if (canAnimate()) {
          gsap.fromTo(detail, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' });
        }
      };

      const list = h('ul', { class: 'tiles' });
      group.items.forEach((skill) => {
        const button = h('button', {
          class: 'tile-btn',
          type: 'button',
          'aria-pressed': 'false',
          onclick: () => show(skill, button)
        }, icon(skill.icon), h('span', { text: skill.name }));
        buttons.push(button);
        list.append(h('li', {}, button));
      });

      const panel = h('div', { class: 'cat' },
        h('div', { class: 'cat-head' },
          h('h3', {}, icon('fa-solid ' + group.icon + ' cat-icon'), group.cat),
          h('span', { class: 'cat-count', text: String(group.items.length).padStart(2, '0') })
        ),
        list,
        detail
      );
      show(group.items[0], buttons[0]);
      skillsRoot.append(panel);
    });
  }

  // ---------- Project live preview ----------
  let openPreview = null;
  const pvDialog = $('#pv-dialog');
  if (pvDialog) {
    const pvFrame = $('#pv-frame');
    const pvTitle = $('#pv-title');
    const pvUrl = $('#pv-url');
    const pvOpen = $('#pv-open');
    const pvClose = $('#pv-close');
    const pvLoading = $('#pv-loading');
    const root = document.documentElement;
    const idleText = pvLoading ? pvLoading.textContent : '';
    let pvTimer = 0;

    const resetPreview = () => {
      clearTimeout(pvTimer);
      root.classList.remove('pv-open');
      root.style.removeProperty('overflow');
      root.style.removeProperty('padding-right');
      if (pvFrame) pvFrame.src = 'about:blank';
      if (pvLoading) {
        pvLoading.hidden = false;
        pvLoading.textContent = idleText;
      }
    };

    openPreview = (project) => {
      if (!project.live) return;
      if (typeof pvDialog.showModal !== 'function') {
        window.open(project.live, '_blank', 'noopener,noreferrer');
        return;
      }
      if (pvTitle) pvTitle.textContent = project.name;
      if (pvUrl) pvUrl.textContent = project.live.replace(/^https?:\/\//, '');
      if (pvOpen) pvOpen.href = project.live;
      if (pvLoading) {
        pvLoading.hidden = false;
        pvLoading.textContent = idleText;
      }
      if (pvFrame) {
        pvFrame.title = project.name + ' live preview';
        pvFrame.src = project.live;
      }
      const gap = window.innerWidth - root.clientWidth;
      root.classList.add('pv-open');
      root.style.overflow = 'hidden';
      if (gap > 0) root.style.paddingRight = gap + 'px';
      pvDialog.showModal();
      if (pvClose) pvClose.focus({ preventScroll: true });
      clearTimeout(pvTimer);
      pvTimer = window.setTimeout(() => {
        if (pvLoading && !pvLoading.hidden) {
          pvLoading.textContent = 'Still loading. If nothing appears, open the site in a new tab.';
        }
      }, 9000);
    };

    if (pvFrame) {
      pvFrame.addEventListener('load', () => {
        if (pvFrame.getAttribute('src') === 'about:blank') return;
        if (pvLoading) pvLoading.hidden = true;
        clearTimeout(pvTimer);
      });
    }
    if (pvClose) pvClose.addEventListener('click', () => pvDialog.close());
    pvDialog.addEventListener('close', resetPreview);
    pvDialog.addEventListener('click', (event) => {
      if (event.target === pvDialog) pvDialog.close();
    });

  }

  document.querySelectorAll('[data-preview]').forEach((button) => {
    button.addEventListener('click', () => {
      if (openPreview) openPreview({ name: button.dataset.name, live: button.dataset.preview });
    });
  });

  // ---------- Work filters ----------
  const works = $('#project-list');
  const filterRoot = $('#project-filters');
  if (works && filterRoot) {
    const archive = $('#archive');
    const status = $('#work-status');
    const items = [...document.querySelectorAll('.work, .arch')];
    const setFilter = (category, announce) => {
      filterRoot.querySelectorAll('button').forEach((button) => {
        const selected = button.dataset.filter === category;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      items.forEach((item) => { item.hidden = category !== 'All' && item.dataset.category !== category; });
      works.classList.toggle('is-filtered', category !== 'All');
      if (archive) archive.hidden = !archive.querySelector('.arch:not([hidden])');
      if (announce) status.textContent = `Showing ${items.filter((item) => !item.hidden).length} projects`;
      if (ScrollTrigger) ScrollTrigger.refresh();
    };
    ['All', ...new Set(items.map((item) => item.dataset.category))].forEach((category) => {
      filterRoot.append(h('button', { class: 'filter-btn', type: 'button', 'data-filter': category, onclick: () => setFilter(category, true) }, category));
    });
    filterRoot.hidden = false;
    setFilter('All');
  }

  // ---------- Lab teaser: a field of needles that turn towards the pointer ----------
  const needles = $('#lab-canvas');
  const nctx = needles && needles.getContext('2d');
  if (nctx) {
    const box = needles.parentElement;
    const target = { x: 0, y: 0, active: false };
    const eased = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let visible = false;

    const draw = (now) => {
      if (!target.active) {
        target.x = width * (0.62 + Math.cos(now * 0.00035) * 0.26);
        target.y = height * (0.4 + Math.sin(now * 0.0005) * 0.28);
      }
      eased.x += (target.x - eased.x) * 0.09;
      eased.y += (target.y - eased.y) * 0.09;
      nctx.clearRect(0, 0, width, height);
      nctx.lineCap = 'round';
      const gap = width < 700 ? 26 : 34;
      const reach = Math.min(420, width * 0.42);
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = (width % gap) / 2; x < width; x += gap) {
          const dx = eased.x - x;
          const dy = eased.y - y;
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.max(0, 1 - distance / reach);
          const length = 3 + pull * gap * 0.42;
          const ux = (dx / distance) * length;
          const uy = (dy / distance) * length;
          // Quieter towards the bottom, where the text sits.
          const alpha = (0.2 + pull * 0.8) * (1 - (y / height) * 0.72);
          nctx.strokeStyle = pull > 0.5 ? `rgba(64,216,230,${alpha})` : `rgba(120,156,226,${alpha})`;
          nctx.lineWidth = 1.2 + pull * 1.4;
          nctx.beginPath();
          nctx.moveTo(x - ux, y - uy);
          nctx.lineTo(x + ux, y + uy);
          nctx.stroke();
        }
      }
    };
    const tick = (now) => {
      raf = 0;
      if (!visible || document.hidden || reduceQuery.matches) return;
      if (now - last > 24) { draw(now); last = now; }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = needles.clientWidth;
      height = needles.clientHeight;
      needles.width = Math.round(width * ratio);
      needles.height = Math.round(height * ratio);
      nctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      eased.x = width * 0.7;
      eased.y = height * 0.35;
      draw(0);
    };
    box.addEventListener('pointermove', (event) => {
      const rect = needles.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
      target.active = true;
    }, { passive: true });
    box.addEventListener('pointerleave', () => { target.active = false; });
    new ResizeObserver(resize).observe(needles);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }).observe(needles);
    document.addEventListener('visibilitychange', start);
    reduceQuery.addEventListener('change', start);
  }

  // ---------- Hero choreography ----------
  const hero = $('#home');
  if (!hero || !gsap || !canAnimate()) return;

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.12 });
  timeline
    .fromTo('.hero-eyebrow, .hero-edition', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.52, stagger: 0.06 }, 0)
    .fromTo('.hero-word-soft', { yPercent: 32, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.92 }, 0.12)
    .fromTo('.hero-word-space', { yPercent: 32, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.02 }, 0.22)
    .fromTo('.hero-period', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42 }, 0.58)
    .fromTo('.hero-statement', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58 }, 0.48)
    .fromTo('.hero-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58 }, 0.58)
    .fromTo('.hero-body .actions > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.44, stagger: 0.09 }, 0.76)
    .fromTo('.hero-index', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.62 }, 0.92)
    .fromTo('.signal', { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 1.05 }, 0.3)
    .fromTo('.signal-label', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 1.04)
    .fromTo('.scroll', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 1.1);

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add('(min-width: 981px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.signal', {
        yPercent: 9,
        scale: .96,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
      });
      gsap.to('.hero-copy', {
        y: -42,
        opacity: .58,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '65% top', scrub: 0.7 }
      });
      gsap.utils.toArray('.sec .eyebrow .eb-rule').forEach((rule) => {
        gsap.fromTo(rule, { scaleX: 0, opacity: .45 }, {
          scaleX: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: rule.closest('.eyebrow'), start: 'top 88%', end: 'top 58%', scrub: .55 }
        });
      });
      gsap.to('.scroll', {
        opacity: 0,
        y: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '28% top', scrub: true }
      });
    });
  }
})();
