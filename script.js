// Highlights the navigation link for the section being read.
const links = document.querySelectorAll('nav a');
const watcher = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => watcher.observe(document.querySelector(a.hash)));
