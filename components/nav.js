(() => {
  const pages = [
    { href: '/projekte.html',        label: 'Projekte' },
    { href: '/berufserfahrung.html', label: 'Erfahrung' },
    { href: '/kontakt.html',         label: 'Kontakt' },
  ];

  const currentPath = window.location.pathname;

  const linksHTML = pages.map(({ href, label }) => {
    const isActive = currentPath.endsWith(href) || currentPath === href;
    return `<li><a href="${href}"${isActive ? ' class="is-active" aria-current="page"' : ''}>${label}</a></li>`;
  }).join('');

  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Hauptnavigation');
  nav.innerHTML = `
    <a href="/index.html" class="nav-identity">Fynn Hofmann</a>
    <ul class="nav-links">${linksHTML}</ul>
  `;

  document.body.prepend(nav);
})();
