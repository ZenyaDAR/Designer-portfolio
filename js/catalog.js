/* ============================================================
   catalog.js — Portfolio filter with real category filtering
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns    = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (!filterBtns.length || !portfolioItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update button states
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      // Filter items using opacity + pointer-events (preserves grid layout)
      portfolioItems.forEach(item => {
        const category = item.dataset.category;
        const isMatch  = filter === 'all' || category === filter;

        if (isMatch) {
          item.classList.remove('filtered-out');
        } else {
          item.classList.add('filtered-out');
        }
      });
    });
  });
});
