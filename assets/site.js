'use strict';
document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.head')) setMenu(false);
});
window.matchMedia('(max-width:800px)').addEventListener('change', () => setMenu(false));

const pickButtons = [...document.querySelectorAll('[data-pick]')];
const panels = [...document.querySelectorAll('[data-panel]')];
function setPick(key) {
  pickButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.pick === key)));
  panels.forEach(panel => { panel.hidden = panel.dataset.panel !== key; });
}
pickButtons.forEach(button => button.addEventListener('click', () => setPick(button.dataset.pick)));
if (pickButtons.length) setPick(pickButtons[0].dataset.pick);

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const books = [...document.querySelectorAll('.book-row[data-category]')];
const counter = document.getElementById('book-count');
function filterBooks(key) {
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(key === button.dataset.filter)));
  const visible = books.filter(book => {
    book.hidden = key !== 'all' && key !== book.dataset.category;
    return !book.hidden;
  });
  counter.textContent = visible.length + '冊';
}
filterButtons.forEach(button => button.addEventListener('click', () => filterBooks(button.dataset.filter)));
