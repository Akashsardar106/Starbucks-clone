// Menu category filtering + search
document.addEventListener('DOMContentLoaded', () => {
  const categoryItems = document.querySelectorAll('.category-list .cat-item');
  const productCards = document.querySelectorAll('.product-card');
  const productGrid = document.getElementById('productGrid');

  // Track current active category ('all' by default)
  let activeCat = 'all';

  // Create a "no results" message element
  const noResults = document.createElement('div');
  noResults.className = 'no-results';
  noResults.style.display = 'none';
  noResults.innerHTML = `
    <p>😞 No products found.</p>
    <p>Try a different search or category.</p>
  `;
  if (productGrid) productGrid.appendChild(noResults);

  // Apply both category + search filters
  function applyFilters() {
    const query = (getSearchParam() || '').toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const catMatch =
        activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
      const text = (card.textContent || '').toLowerCase();
      const searchMatch = !query || text.includes(query);
      const show = catMatch && searchMatch;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });

    if (productGrid) {
      const grid = productGrid;
      const isGrid = getComputedStyle(grid).display === 'grid';
      // Show no-results only when nothing visible
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      // Ensure no-results doesn't break the grid layout
      if (isGrid) {
        noResults.style.gridColumn = '1 / -1';
      }
    }
  }

  // Read `?search=` from URL
  function getSearchParam() {
    const params = new URLSearchParams(window.location.search);
    return params.get('search') || '';
  }

  // Sync the search input value with the URL param
  function syncSearchInput() {
    const input = document.querySelector(
      'form[role="search"] input[type="search"]',
    );
    if (input) {
      input.value = getSearchParam();
    }
  }

  categoryItems.forEach((item) => {
    item.addEventListener('click', () => {
      // toggle active class on sidebar
      categoryItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');

      activeCat = item.getAttribute('data-cat');
      applyFilters();
    });
  });

  // Listen for search submissions from the navbar (custom event dispatched by starbucksjs.js)
  window.addEventListener('menu-search', (e) => {
    applyFilters();
  });

  // Init: apply search from URL + sync input
  syncSearchInput();
  applyFilters();
});
