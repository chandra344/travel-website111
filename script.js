// simple tab behavior: show only the target section
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.section');
  const activate = (id) => {
    // switch active button
    buttons.forEach(b => b.classList.toggle('active', b.dataset.target === id));
    // switch sections
    sections.forEach(s => s.classList.toggle('active', s.id === id));
    // scroll to top of content area for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // attach click handlers
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = btn.dataset.target;
      activate(target);
    });
  });

  // set default active (home)
  activate('home');

  // allow linking with hash e.g. index.html#pantai
  const hash = location.hash.replace('#','');
  if (hash) {
    const valid = Array.from(sections).some(s => s.id === hash);
    if (valid) activate(hash);
  }

  // update hash when user clicks so page can be shared
  buttons.forEach(b => b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.target);
  }));
});
