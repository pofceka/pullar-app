const examples = [
  ['12 dollars for lunch', 'Eating out', '−$12.00'],
  ['18 dollars for a taxi', 'Transport', '−$18.00'],
  ['Salary of 3,200 dollars', 'Salary', '+$3,200.00']
];
const controls = document.querySelector('figcaption');
const choices = controls.querySelectorAll('[aria-pressed]');
const play = document.querySelector('#play');
const sheet = document.querySelector('.sheet');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timer;

function showExample(index) {
  current = index;
  const [phrase, category, amount] = examples[index];
  choices.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  document.querySelector('#phrase').textContent = '“' + phrase + '”';
  document.querySelector('#category').textContent = category;
  document.querySelector('#amount').textContent = amount;
  sheet.classList.toggle('income', amount.startsWith('+'));
  if (!reduced.matches) {
    sheet.animate([{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], 300);
    sheet.querySelector('.result').animate([{opacity: 0}, {opacity: 1}], {
      delay: 1050, duration: 250, fill: 'backwards'
    });
  }
}

function autoplay(active) {
  clearInterval(timer);
  timer = active ? setInterval(() => showExample((current + 1) % examples.length), 5000) : null;
  play.textContent = active ? 'Ⅱ' : '▶';
  play.setAttribute('aria-label', active ? 'Pause examples' : 'Play examples');
  sheet.classList.toggle('playing', active);
}
choices.forEach((button, i) => button.onclick = () => {
  autoplay(false);
  showExample(i);
});
play.onclick = () => autoplay(!timer);
controls.hidden = false;
autoplay(!reduced.matches);
reduced.onchange = () => autoplay(false);

const week = [
  {Coffee: 4, Lunch: 12},
  {Groceries: 54, Taxi: 18},
  {Lunch: 12, Cinema: 16},
  {Books: 32, Coffee: 4},
  {Dinner: 48, Taxi: 18},
  {Groceries: 68, Flowers: 18},
  {Brunch: 24, Train: 8}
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
selectDay(1);
document.querySelector('.chart').hidden = false;
