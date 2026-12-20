const search = document.getElementById('search');
const brand = document.getElementById('brand');
const cards = document.querySelectorAll('.card');
const count = document.getElementById('count');
const empty = document.getElementById('empty');

function applyFilters() {
  const query = search.value.trim().toLowerCase();
  const selectedBrand = brand.value;
  let shown = 0;

  cards.forEach((card) => {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesBrand = selectedBrand === 'all' || card.dataset.brand === selectedBrand;
    const visible = matchesText && matchesBrand;

    card.hidden = !visible;
    if (visible) shown++;
  });

  count.textContent = `Showing ${shown} of ${cards.length} cars`;
  empty.hidden = shown !== 0;
}

search.addEventListener('input', applyFilters);
brand.addEventListener('change', applyFilters);
applyFilters();