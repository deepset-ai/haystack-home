const dropdowns = [...document.querySelectorAll('.nav-dropdown')].map((root) => ({
  root,
  button: root.querySelector(':scope > button'),
}));
const isOpen = ({ button }) => button.getAttribute('aria-expanded') === 'true';
const setOpen = (dropdown, open) => dropdown.button.setAttribute('aria-expanded', String(open));

dropdowns.forEach((dropdown) => {
  dropdown.button.addEventListener('click', () => {
    const open = !isOpen(dropdown);
    dropdowns.forEach((other) => setOpen(other, false));
    setOpen(dropdown, open);
  });
  dropdown.root.addEventListener('focusout', (event) => {
    if (!dropdown.root.contains(event.relatedTarget)) setOpen(dropdown, false);
  });
});

document.addEventListener('click', (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.root.contains(event.target)) setOpen(dropdown, false);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const open = dropdowns.find(isOpen);
  if (!open) return;
  setOpen(open, false);
  open.button.focus();
});

document.querySelectorAll('.nav-toggle-btn').forEach((toggle) => {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'));
  const set = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      set(false);
      toggle.focus();
    }
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) set(false);
  });
  window.matchMedia('(min-width:901px)').addEventListener('change', (e) => {
    if (e.matches) set(false);
  });
});
