/* RUVAN Technologies: navigation, reveal-on-scroll, FAQ, training tabs, contact form. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const topics = {
    'Technical training': ['Structured technical courses for students and teams.', ['Fundamentals to applied projects', 'Hands-on labs']],
    'Generative AI': ['Using generative AI tools and building simple AI-powered applications.', ['Prompting and workflows', 'Responsible use']],
    'Python and Java': ['Programming from first principles through to working programs.', ['Python for automation and data', 'Java for application development']],
    'Data Analytics': ['Collecting, cleaning and presenting data so it supports decisions.', ['Spreadsheets and SQL', 'Dashboards and reporting']],
    'Soft Skills': ['Communication and teamwork skills for technical careers.', ['Presentation practice', 'Collaboration in projects']],
    'Workshops and Bootcamps': ['Short, focused sessions and longer intensive programmes.', ['Campus and corporate formats', 'Project-based outcomes']]
  };

  function nav() {
    const header = document.getElementById('nav'), burger = document.getElementById('burger');
    const links = [...header.querySelectorAll('nav a')];
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
    const setOpen = o => {
      header.classList.toggle('open', o);
      burger.setAttribute('aria-expanded', o);
      burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
      document.body.style.overflow = o ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setOpen(!header.classList.contains('open')));
    addEventListener('keydown', e => e.key === 'Escape' && setOpen(false));
    links.forEach(a => a.addEventListener('click', () => setOpen(false)));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('[data-nav]').forEach(s => io.observe(s));
  }

  function reveal() {
    const items = document.querySelectorAll('.values article,.trio article,.mv article,.tile,.card,.serve article,.steps li,.formats article,.project,.why li,.stats div');
    items.forEach(el => el.classList.add('reveal'));
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  }

  function faq() {
    const all = document.querySelectorAll('.faq details');
    all.forEach(d => d.addEventListener('toggle', () => { if (d.open) all.forEach(o => o !== d && (o.open = false)); }));
  }

  function tabs() {
    const bar = document.getElementById('tabs'), body = document.getElementById('tabBody');
    const show = k => {
      [...bar.children].forEach(b => b.setAttribute('aria-selected', b.textContent === k));
      const [d, l] = topics[k];
      body.innerHTML = `<p>${d}</p><ul>${l.map(i => `<li>${i}</li>`).join('')}</ul>`;
    };
    Object.keys(topics).forEach((k, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = k; b.onclick = () => show(k);
      bar.append(b); if (!i) show(k);
    });
  }

  function form() {
    const KEY = (window.RUVAN_CONFIG && window.RUVAN_CONFIG.web3formsKey) || '';
    const f = document.getElementById('form'), status = document.getElementById('status');
    const say = (m, c) => { status.textContent = m; status.className = 'full ' + (c || ''); };
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (!f.name.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value) || !f.message.value.trim()) return say('Enter your name, a valid email and a message.', 'err');
      if (!KEY) { const b = encodeURIComponent('Name: ' + f.name.value + '\nPhone: ' + f.phone.value + '\nService: ' + f.service.value + '\n\n' + f.message.value); location.href = 'mailto:keerthirendz@gmail.com?subject=' + encodeURIComponent('New enquiry from RUVAN website') + '&body=' + b; return say('Opening your email app with your message ready to send. You can also reach us on WhatsApp.', 'ok'); }
      f.access_key.value = KEY;
      const btn = f.querySelector('button'); btn.disabled = true; say('Sending…');
      try {
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) });
        const data = await res.json();
        if (data.success) { say('Thank you. Your message has been sent and we will reply soon.', 'ok'); f.reset(); }
        else say(data.message || 'The message could not be sent. Please try again.', 'err');
      } catch (err) { say('Network error. Check your connection and try again, or contact us on WhatsApp.', 'err'); }
      btn.disabled = false;
    });
  }

  addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    document.getElementById('yr').textContent = new Date().getFullYear();
    nav(); reveal(); faq(); tabs(); form();
    document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => { const s = document.querySelector('select[name=service]'); if (s) s.value = a.dataset.service.replace(/&amp;/g, '&'); }));
  });
})();
