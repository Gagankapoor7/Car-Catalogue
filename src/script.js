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

// ---- Visitor counter ----
async function loadVisits() {
  const el = document.getElementById('visit-count');
  if (!el) return;
  try {
    // Count once per browser session, so refreshing doesn't inflate the number
    const alreadyCounted = sessionStorage.getItem('visitCounted');
    const res = await fetch('/api/visits', { method: alreadyCounted ? 'GET' : 'POST' });
    if (!res.ok) throw new Error('API error ' + res.status);
    const data = await res.json();
    el.textContent = data.count.toLocaleString();
    sessionStorage.setItem('visitCounted', '1');
  } catch (err) {
    el.parentElement.hidden = true; // hide the line if the API isn't reachable
  }
}
loadVisits();