(() => {
  const year = new Date().getFullYear();

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <span class="footer-copy">&copy; ${year} Fynn Hofmann</span>
    <span class="footer-mark">FH</span>
    <nav class="footer-links" aria-label="Footer-Navigation">
      <a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
      <a href="https://linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
    </nav>
  `;

  document.body.appendChild(footer);
})();
