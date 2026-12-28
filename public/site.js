(() => {
  const search = document.querySelector('#search');
  const category = document.querySelector('#category');
  if (search && category) {
    const cards = Array.from(document.querySelectorAll('.resource-card'));
    const count = document.querySelector('#resource-count');
    const empty = document.querySelector('#empty');
    document.querySelector('.filter-bar').hidden = false;
    const filter = () => {
      const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      for (const card of cards) {
        const match = words.every(word => card.dataset.search.toLowerCase().includes(word)) &&
          (!category.value || category.value === card.dataset.category);
        card.hidden = !match;
        if (match) visible++;
      }
      count.textContent = visible + (visible === 1 ? ' resource' : ' resources');
      empty.hidden = visible !== 0;
    };
    search.addEventListener('input', filter);
    category.addEventListener('change', filter);
    filter();
  }
  // Preserve bookmarks from the original single-page site.
  if (location.pathname === '/' && ['#services','#contact','#payments','#tools'].includes(location.hash)) {
    const targets = {'#services':'/services/','#contact':'/contact/','#payments':'/contact/#payments','#tools':'/resources/'};
    location.replace(targets[location.hash]);
  }
})();
