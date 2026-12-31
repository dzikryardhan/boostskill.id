(function () {
  const button = document.querySelector('.eco-toggle');
  const nav = document.querySelector('#eco-menu');
  if (button && nav) {
    function close() { nav.classList.remove('is-open'); button.setAttribute('aria-expanded','false'); }
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { close(); button.focus(); }
    });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', close);
  }
  const search = document.getElementById('app-search');
  if (!search) return;
  const filters = [...document.querySelectorAll('[data-app-filter]')];
  const cards = [...document.querySelectorAll('.eco-app')];
  let category = 'all';
  function update() {
    const query = search.value.trim().toLowerCase();
    let found = 0;
    cards.forEach(card => {
      card.hidden = !((category === 'all' || card.dataset.category === category) && card.dataset.search.toLowerCase().includes(query));
      if (!card.hidden) found++;
    });
    document.getElementById('app-count').textContent = found + ' aplikasi';
    document.getElementById('app-empty').hidden = found !== 0;
    const concepts = document.getElementById('concept-list');
    if (concepts) { const matching = cards.some(c => c.classList.contains('concept') && !c.hidden); concepts.hidden = !matching; if (query || category !== 'all') concepts.open = matching; else concepts.open = false; }
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    category = btn.dataset.appFilter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    update();
  }));
  search.addEventListener('input',update);
  update();
})();
