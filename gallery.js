const viewer = document.querySelector('dialog');
const enlarged = viewer.querySelector('img');
for (const button of document.querySelectorAll('.photo')) {
  button.addEventListener('click', () => {
    const photo = button.querySelector('img');
    enlarged.src = photo.src;
    enlarged.alt = photo.alt;
    viewer.querySelector('strong').textContent = button.closest('article').querySelector('h3').textContent;
    viewer.showModal();
  });
}
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

const filters = document.querySelector('.filters');
const entries = document.querySelectorAll('#gallery article[data-medium]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  for (const option of filters.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const card of entries) {
    card.hidden = button.dataset.filter !== 'all'
      && !card.dataset.medium.split(' ').includes(button.dataset.filter);
  }
});
