// menu mobile
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // referme le menu quand on choisit un lien
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// onglets de projets
const projectTabs = document.querySelectorAll('.project-filter-btn');
const projectPanels = document.querySelectorAll('.project-panel');

projectTabs.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.projectTab;

    projectTabs.forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('aria-expanded', String(isActive));
    });

    projectPanels.forEach((panel) => {
      const shouldOpen = panel.id === `project-panel-${target}`;
      panel.classList.toggle('is-open', shouldOpen);
    });
  });
});
