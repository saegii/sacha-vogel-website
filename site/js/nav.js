const navLinks = [...document.querySelectorAll('.nav a')];

function highlightNavLink(sectionId) {
  navLinks.forEach(link => link.classList.toggle('on', link.getAttribute('href') === '#' + sectionId));
}

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) highlightNavLink(entry.target.id);
  });
}, { rootMargin: '-50% 0px -50% 0px' });

navLinks.forEach(link => sectionObserver.observe(document.querySelector(link.getAttribute('href'))));
