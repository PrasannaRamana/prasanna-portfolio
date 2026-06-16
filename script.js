const portfolioData = {
  navItems: [
    { label: 'Home', href: '#home', route: 'home', icon: 'bi-house-door' },
    { label: 'Skills', href: '#skills', route: 'skills', icon: 'bi-stars' },
    { label: 'Education', href: '#education', route: 'education', icon: 'bi-mortarboard' },
    { label: 'Experience', href: '#experience', route: 'experience', icon: 'bi-briefcase' },
    { label: 'Project', href: '#Project', route: 'Project', icon: 'bi-window-stack' },
    { label: 'Contact', href: '#contact', route: 'contact', icon: 'bi-envelope' }
  ],
  skillGroups: [
    {
      title: 'Programming & Web',
      icon: 'bi-code-slash',
      skills: [
        {
          label: 'Java',
          image: 'https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg',
          alt: 'Java'
        },
        {
          label: 'Spring Boot',
          image: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Spring_Boot.svg',
          alt: 'Spring Boot'
        },
        {
          label: 'JDBC',
          icon: 'bi-database-gear'
        },
        {
          label: 'HTML',
          image: 'https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg',
          alt: 'HTML'
        },
        {
          label: 'CSS',
          image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg',
          alt: 'CSS'
        },
        {
          label: 'JavaScript',
          image: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg',
          alt: 'JavaScript'
        }
      ]
    },
    {
      title: 'Tools & Software',
      icon: 'bi-tools',
      skills: [
        { label: 'Figma', icon: 'bi-palette' },
        {
          label: 'VS Code',
          image: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg',
          alt: 'VS Code'
        },
        { label: 'MS Office', icon: 'bi-microsoft' },
        { label: 'Canva', icon: 'bi-brush' }
      ]
    },
    {
      title: 'Networking & Data',
      icon: 'bi-router',
      skills: [
        { label: 'Devices', icon: 'bi-router' },
        { label: 'Protocols', icon: 'bi-share' },
        { label: 'Windows', icon: 'bi-microsoft' },
        { label: 'MySQL', icon: 'bi-database-fill-check' }
      ]
    }
  ],
  education: [
    {
      title: 'Dip In ECE',
      meta: 'Thiagrarajar polytechnic college salem',
      icon: 'bi-cpu',
      description: 'Electronics and Communication Engineering foundation with hands-on technical learning.'
    },
    {
      title: 'B.Tech IT',
      meta: 'R P Sarathy Institute of technology',
      icon: 'bi-laptop',
      description: 'Information Technology studies focused on software, systems, and modern digital solutions.'
    }
  ],
  experience: [
    {
      title: 'Lead Trainee',
      meta: 'One year @ TVS Motros Hosur in QAD',
      icon: 'bi-building-gear',
      description: 'Worked in a professional manufacturing technology environment with exposure to QAD workflows.'
    }
  ],
  projects: [
    {
      image: 'sympo.png',
      alt: 'Project 1',
      title: 'Project One Title',
      category: 'Web Development',
      description: 'Description for Project 1. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      image: 'nitha.png',
      alt: 'Project 2',
      title: 'Project Two Title',
      category: 'App Development',
      description: 'Description for Project 2. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      image: 'coffee.png',
      alt: 'Project 3',
      title: 'Project Three Title',
      category: 'Graphic Design',
      description: 'Description for Project 3. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      image: 'rootmap.png',
      alt: 'Project 4',
      title: 'Project Four Title',
      category: 'AI Solution',
      description: 'Description for Project 4. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      image: 'cal.png',
      alt: 'Project 5',
      title: 'Project Five Title',
      category: 'Data Analysis',
      description: 'Description for Project 5. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    },
    {
      image: 'guss.png',
      alt: 'Project 6',
      title: 'Project Six Title',
      category: 'Cyber Security',
      description: 'Description for Project 6. Lorem ipsum dolor sit amet consectetur adipisicing elit.'
    }
  ]
};

const createElement = (tag, className, html) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (html) element.innerHTML = html;
  return element;
};

const renderNavigation = () => {
  const desktopNav = document.getElementById('desktopNav');
  const mobileNav = document.getElementById('mobileNav');
  const markup = portfolioData.navItems.map((item) => `
    <li class="nav-item">
      <a class="nav-link" href="${item.href}" data-route="${item.route}">
        <i class="bi ${item.icon}"></i>${item.label}
      </a>
    </li>
  `).join('');

  if (desktopNav) desktopNav.innerHTML = markup;
  if (mobileNav) mobileNav.innerHTML = markup;
};

const renderSkills = () => {
  const skillsGrid = document.getElementById('skillsGrid');
  if (!skillsGrid) return;

  skillsGrid.innerHTML = portfolioData.skillGroups.map((group) => `
    <article class="skill-card reveal-on-scroll">
      <div class="skill-card__header">
        <i class="bi ${group.icon}"></i>
        <h3>${group.title}</h3>
      </div>
      <div class="skill-list-grid">
        ${group.skills.map((skill) => `
          <div class="skill-item">
            ${skill.image
              ? `<img src="${skill.image}" alt="${skill.alt || skill.label}" loading="lazy">`
              : `<i class="bi ${skill.icon}" aria-hidden="true"></i>`}
            <p>${skill.label}</p>
          </div>
        `).join('')}
      </div>
    </article>
  `).join('');
};

const renderTimeline = (selector, items) => {
  const container = document.getElementById(selector);
  if (!container) return;

  container.innerHTML = items.map((item) => `
    <article class="timeline-card reveal-on-scroll">
      <div class="timeline-icon"><i class="bi ${item.icon}"></i></div>
      <div>
        <span class="timeline-card__meta">${item.meta}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join('');
};

const renderProjects = () => {
  const showcase = document.getElementById('projectShowcase');
  if (!showcase) return;

  const [featuredProject, ...otherProjects] = portfolioData.projects;

  showcase.innerHTML = `
    <article class="project-feature reveal-on-scroll">
      <div class="project-feature__media">
        <img src="${featuredProject.image}" alt="${featuredProject.alt}" loading="eager">
      </div>
      <div class="project-feature__content">
        <span class="project-chip">${featuredProject.category}</span>
        <h3>${featuredProject.title}</h3>
        <p>${featuredProject.description}</p>
        <a href="#" class="project-btn">View Project</a>
      </div>
    </article>
    <div class="project-card-grid">
      ${otherProjects.map((project, index) => `
        <article class="project-card reveal-on-scroll" style="--delay:${index * 70}ms;">
          <div class="project-card__image">
            <img src="${project.image}" alt="${project.alt}" loading="lazy">
          </div>
          <div class="project-card__body">
            <span class="project-chip">${project.category}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="#" class="project-link">View Project <i class="bi bi-arrow-up-right"></i></a>
          </div>
        </article>
      `).join('')}
    </div>
  `;
};

const setupTheme = () => {
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('portfolio-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (systemDark ? 'dark' : 'light');

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    if (!themeToggle) return;
    const isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  applyTheme(initialTheme);
  themeToggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
};

const setupScrollReveal = () => {
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((item) => observer.observe(item));
};

const setupSkillPulse = () => {
  const skillItems = [...document.querySelectorAll('.skill-item')];
  if (!skillItems.length) return;

  let index = 0;
  window.setInterval(() => {
    skillItems.forEach((item) => item.classList.remove('is-pulsing'));
    skillItems[index]?.classList.add('is-pulsing');
    index = (index + 1) % skillItems.length;
  }, 1300);
};

const setupOffcanvas = () => {
  const offcanvasEl = document.getElementById('offcanvasNavbar');
  const toggler = document.getElementById('navToggler');
  if (!offcanvasEl || !toggler) return;

  const getLinks = () => offcanvasEl.querySelectorAll('.nav-link');

  offcanvasEl.addEventListener('show.bs.offcanvas', () => {
    toggler.classList.add('toggled');
    getLinks().forEach((link, index) => {
      link.classList.remove('is-visible');
      window.setTimeout(() => link.classList.add('is-visible'), index * 55 + 80);
    });
  });

  offcanvasEl.addEventListener('hide.bs.offcanvas', () => {
    toggler.classList.remove('toggled');
    getLinks().forEach((link) => link.classList.remove('is-visible'));
  });

  getLinks().forEach((link) => {
    link.addEventListener('click', () => {
      const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
      offcanvas?.hide();
    });
  });
};

const setupRouting = () => {
  const navLinks = () => document.querySelectorAll('[data-route]');
  const sections = [...document.querySelectorAll('[data-route-section]')];

  const setActiveRoute = (route) => {
    navLinks().forEach((link) => {
      link.classList.toggle('active', link.dataset.route === route);
    });
  };

  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const targetId = anchor.getAttribute('href');
    if (targetId === '#') {
      event.preventDefault();
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', targetId);
    setActiveRoute(anchor.dataset.route || target.id);
  });

  const routeObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveRoute(visible.target.dataset.routeSection);
  }, { threshold: [0.28, 0.42, 0.58] });

  sections.forEach((section) => routeObserver.observe(section));
  setActiveRoute((window.location.hash || '#home').replace('#', ''));
};

document.addEventListener('DOMContentLoaded', () => {
  renderNavigation();
  renderSkills();
  renderTimeline('educationGrid', portfolioData.education);
  renderTimeline('experienceGrid', portfolioData.experience);
  renderProjects();
  setupTheme();
  setupScrollReveal();
  setupSkillPulse();
  setupOffcanvas();
  setupRouting();
});
