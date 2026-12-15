document.querySelectorAll('[data-catalog]').forEach((catalog) => {
  const input = catalog.querySelector('[data-search]');
  const select = catalog.querySelector('[data-filter]');
  const maint = catalog.querySelector('[data-maintainer]');
  const sort = catalog.querySelector('[data-sort]');
  const grid = catalog.querySelector('.resource-grid');
  const cards = [...catalog.querySelectorAll('[data-card]')];
  const count = catalog.querySelector('[data-count]');
  const PAGE = 24;
  let limit = PAGE;
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'button button-dark catalog-more';
  more.hidden = true;
  grid.after(more);
  const apply = (reset) => {
    if (reset === true) limit = PAGE;
    const query = (input?.value || '').trim().toLowerCase();
    const filter = select?.value || 'all';
    const maintainer = maint?.value || 'all';
    let matches = 0;
    let shown = 0;
    cards.forEach((card) => {
      const cats = (card.dataset.category || '').split('|');
      const match = (!query || card.textContent.toLowerCase().includes(query)) && (filter === 'all' || cats.includes(filter)) && (maintainer === 'all' || card.dataset.maintainer === maintainer);
      if (match) matches += 1;
      const show = match && matches <= limit;
      card.hidden = !show;
      if (show) shown += 1;
    });
    if (count) count.textContent = matches > shown ? `${shown} of ${matches} shown` : `${matches} shown`;
    more.hidden = matches <= shown;
    more.textContent = `Show more (${Math.min(PAGE, matches - shown)} of ${matches - shown} remaining)`;
  };
  more.addEventListener('click', () => { limit += PAGE; apply(); });
  const order = () => {
    const mode = sort?.value || 'default';
    const sorted = [...cards];
    if (mode === 'az') sorted.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title));
    sorted.forEach((card) => grid.appendChild(card));
    apply(true);
  };
  input?.addEventListener('input', () => apply(true));
  select?.addEventListener('change', () => apply(true));
  maint?.addEventListener('change', () => apply(true));
  sort?.addEventListener('change', order);
  apply(true);
});
