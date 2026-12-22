(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('nav');
  if (header && nav) {
    if (!nav.id) nav.id = 'site-navigation';
    let toggle = header.querySelector('.menu-toggle');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'menu-toggle';
      toggle.textContent = 'Menu';
      header.insertBefore(toggle, nav);
    }
    toggle.setAttribute('aria-controls', nav.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Toggle main navigation');
    const closeMenu = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 620) closeMenu();
    });
  }

  // Add one relevant, editorially contextual course link to learning pages.
  const path = window.location.pathname.toLowerCase();
  const main = document.querySelector('main');
  if (main && !main.querySelector('.service-cta')) {
    let course = null;
    if (/\/ielts\/?$|complete-ielts|ielts-speaking|ielts-writing|ielts-reading|ielts-listening|ielts-vocabulary|ielts-mock|ielts-band|common-ielts|ielts-vs-pte|choose-between-ielts/.test(path)) {
      course = { label: 'Explore IELTS coaching and guided preparation at British Conclave', href: 'https://britishconclave.com/ielts-coaching-ludhiana/' };
    } else if (/\/pte\/?$|pte-academic|pte-describe|pte-repeat|pte-writing/.test(path)) {
      course = { label: 'Explore PTE Academic coaching at British Conclave', href: 'https://britishconclave.com/pte-coaching-ludhiana/' };
    } else if (/\/spoken-english\/?$|improve-spoken-english|improve-english-pronunciation/.test(path)) {
      course = { label: 'Explore spoken English classes at British Conclave', href: 'https://britishconclave.com/spoken-english-classes-ludhiana/' };
    }
    if (course) {
      const aside = document.createElement('aside');
      aside.className = 'service-cta';
      const copy = document.createElement('p');
      copy.textContent = 'Looking for trainer-led support alongside independent practice?';
      const link = document.createElement('a');
      link.href = course.href;
      link.textContent = course.label;
      link.target = '_blank';
      link.rel = 'noopener';
      aside.append(copy, link);
      const disclosure = main.querySelector('.disclosure');
      if (disclosure) main.insertBefore(aside, disclosure);
      else main.appendChild(aside);
    }
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();