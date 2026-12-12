const week = [
  {Coffee: 4, Lunch: 12},
  {Groceries: 54, Taxi: 18},
  {Coffee: 4, Taxi: 24},
  {Groceries: 74, Train: 12},
  {Brunch: 32, Coffee: 4},
  {Dinner: 48, Taxi: 18},
  {Groceries: 20, Lunch: 12}
];
const sum = values => values.reduce((a, b) => a + b, 0);
const totals = week.map(day => sum(Object.values(day)));
const days = document.querySelector('#days');
const purchases = document.querySelector('#purchases');
document.querySelector('#total').textContent = '$' + sum(totals);
function selectDay(index) {
  Array.from(days.children).forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  purchases.replaceChildren();
  for (const [label, amount] of Object.entries(week[index])) {
    const row = document.createElement('div');
    row.className = 'row';
    const cost = document.createElement('b');
    cost.textContent = '−$' + amount;
    row.append(label, cost);
    purchases.append(row);
  }
}
['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((label, i) => {
  const button = document.createElement('button');
  const bar = document.createElement('span');
  bar.style.height = (totals[i] / Math.max(...totals) * 100) + 'px';
  button.append('$' + totals[i], bar, label);
  button.onclick = () => selectDay(i);
  days.append(button);
});
selectDay(6);
document.querySelector('.chart').hidden = false;

const menu = document.querySelector('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  document.querySelector('#links').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && menu.getAttribute('aria-expanded') === 'true') toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
