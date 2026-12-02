(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const navLinks = nav?.querySelectorAll('a') ?? [];

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    nav?.classList.toggle('is-open', !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Abrir menu');
      nav?.classList.remove('is-open');
    });
  });

  const componentSearch = document.querySelector('#component-search');
  const componentCards = [...document.querySelectorAll('.component-card')];
  const emptyMessage = document.querySelector('#search-empty');

  componentSearch?.addEventListener('input', (event) => {
    const query = event.currentTarget.value
      .trim()
      .toLocaleLowerCase('pt-BR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    let visibleCount = 0;
    componentCards.forEach((card) => {
      const searchableText = `${card.dataset.component ?? ''} ${card.textContent ?? ''}`
        .toLocaleLowerCase('pt-BR')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      const matches = searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
  });

  const phases = [
    {
      name: 'Admissão',
      description: 'O pistão desce. A válvula de admissão abre e a mistura de ar e combustível entra no cilindro.',
      direction: 'PISTÃO DESCENDO',
      label: '01 — ADMISSÃO',
      pistonOffset: 60,
    },
    {
      name: 'Compressão',
      description: 'As válvulas ficam fechadas e o pistão sobe, comprimindo a mistura. Perto do topo, a vela inicia a ignição.',
      direction: 'PISTÃO SUBINDO',
      label: '02 — COMPRESSÃO',
      pistonOffset: 0,
    },
    {
      name: 'Combustão',
      description: 'A mistura queima e se expande, empurrando o pistão para baixo. É o tempo que entrega força ao virabrequim.',
      direction: 'PISTÃO DESCENDO',
      label: '03 — COMBUSTÃO',
      pistonOffset: 60,
    },
    {
      name: 'Escape',
      description: 'A válvula de escape abre e o pistão sobe, expulsando os gases queimados. Então o ciclo recomeça.',
      direction: 'PISTÃO SUBINDO',
      label: '04 — ESCAPE',
      pistonOffset: 0,
    },
  ];

  const phaseButtons = [...document.querySelectorAll('.phase-button')];
  const cycleVisual = document.querySelector('#cycle-visual');
  const piston = document.querySelector('#cycle-piston');
  const intakeValve = document.querySelector('.valve-intake');
  const exhaustValve = document.querySelector('.valve-exhaust');
  const phaseCount = document.querySelector('#phase-count');
  const phaseName = document.querySelector('#phase-name');
  const phaseDescription = document.querySelector('#phase-description');
  const phaseDirection = document.querySelector('#phase-direction');
  const visualPhase = document.querySelector('#visual-phase');
  let activePhase = 0;

  function showPhase(index) {
    activePhase = (index + phases.length) % phases.length;
    const phase = phases[activePhase];

    phaseButtons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === activePhase;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    if (cycleVisual) cycleVisual.dataset.phase = String(activePhase);
    if (intakeValve) intakeValve.classList.toggle('is-open', activePhase === 0);
    if (exhaustValve) exhaustValve.classList.toggle('is-open', activePhase === 3);
    if (piston) piston.setAttribute('transform', `translate(0 ${phase.pistonOffset})`);
    if (phaseCount) phaseCount.textContent = `ETAPA 0${activePhase + 1} / 04`;
    if (phaseName) phaseName.textContent = phase.name;
    if (phaseDescription) phaseDescription.textContent = phase.description;
    if (phaseDirection) phaseDirection.textContent = phase.direction;
    if (visualPhase) visualPhase.textContent = phase.label;
  }

  phaseButtons.forEach((button) => {
    button.addEventListener('click', () => showPhase(Number(button.dataset.phase)));
  });
  document.querySelector('#phase-prev')?.addEventListener('click', () => showPhase(activePhase - 1));
  document.querySelector('#phase-next')?.addEventListener('click', () => showPhase(activePhase + 1));

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
  showPhase(0);
})();
