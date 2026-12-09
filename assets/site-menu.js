const siteMenu = document.querySelector('.site-menu');
const menuToggle = siteMenu.querySelector('#menu-toggle');
const menuLinks = siteMenu.querySelector('#site-menu-list');

function setMenuOpen(open) {
  menuLinks.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => setMenuOpen(menuLinks.hidden));
menuLinks.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', event => {
  if (!siteMenu.contains(event.target) && !menuLinks.hidden) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menuLinks.hidden) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
