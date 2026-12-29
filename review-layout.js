(() => {
  // Match only projects published in both editions.
  const pairedProjects = new Set([
    'fangshan-haoshi',
    'haidian-jiwa',
    'huangzhuang-dream',
    'jiwa-gashapon',
    'lost-property',
    'poti',
    'quanying-type',
    'rolling-days',
    'spring-equinox',
    'super-jiwa',
    'the-seventh-day',
    'tiangou',
    'tianshili-cod-sausage',
    'tranquil-utopia',
    'united-nations-candidate',
    'xiaoshajiang-tea',
    'zhang-chun-xia',
    'zhang-chun-xia-poster',
  ]);
  const projectId = document.querySelector('meta[name="portfolio-project-id"]')?.content;
  const workPath = pairedProjects.has(projectId) ? 'case-' + projectId + '.html' :
    document.querySelector('#work-results') ? 'work.html' : '';
  const note = document.querySelector('.header .header-note');
  if (note) {
    const links = document.createElement('div');
    links.className = 'edition-links';
    note.replaceWith(links);
    links.append(note);
    links.insertAdjacentHTML('beforeend', `<a class="edition-link" href="../portfolio/${workPath}" aria-label="切换到 MY WORK · Switch to MY WORK"><svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="currentColor"><path d="M2 2h7v7H2zm9 0h7v7h-7zM2 11h7v7H2zm9 0h7v7h-7z"/></svg>MY WORK<svg aria-hidden="true" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M2 10 10 2M2 2h8v8"/></svg></a>`);
  }

  const motionAllowed = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  if (hero) {
    const bottom = hero.querySelector('.hero-bottom');
    new IntersectionObserver(([entry]) => {
      const away = entry.intersectionRatio < .7;
      bottom.classList.toggle('away', away);
      bottom.inert = away;
    }, {threshold:[0,.7,1]}).observe(hero);
  }
  const detail = document.querySelector('#project-detail');
  const heading = detail?.querySelector('.detail-heading');
  if (heading) {
    const title = heading.querySelector('h1')?.textContent.trim();
    const project = window.portfolioProjects?.find(p => p.isReal && p.title === title)
      || window.portfolioProjects?.find(p => location.pathname.endsWith('/project-' + p.id + '.html'));
    if (project) {
      const facts = document.createElement('dl');
      facts.className = 'project-facts';
      function add(label, value) {
        if (!value) return;
        const group = document.createElement('div');
        const term = document.createElement('dt');
        const definition = document.createElement('dd');
        term.textContent = label;
        definition.append(value);
        group.append(term,definition);
        facts.append(group);
      }
      add('时间',window.formatProjectDate(project));
      add('设计内容',project.outputs?.join(' · '));
      add('工具',detail.querySelector('.project-tools'));
      const copy = project.id === 'rolling-days' ? project.introduction : detail.querySelector('.project-reading-copy')?.textContent || project.introduction || project.description?.[0];
      if (typeof copy === 'string') add('项目概念',copy.match(/^[^。！？\n]+[。！？]?/)?.[0]);
      heading.after(facts);
    }
  }
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (motionAllowed()) entry.target.animate(
        [{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],
        {duration:320,delay:entry.target.matches('.about-copy')?80:0,easing:'ease-out'}
      );
    }
  });
  document.querySelectorAll('.about-portrait,.about-copy,#project-detail figure').forEach(node => reveal.observe(node));
})();
