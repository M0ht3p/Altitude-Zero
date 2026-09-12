const searchInput = document.querySelector('#brand-search');
const brandItems = document.querySelectorAll('.carousel-item');

searchInput?.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  brandItems.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? '' : 'none';
  });
});
