const week = document.querySelector('#week');
const inputs = Array.from(week.querySelectorAll('input'));
const output = week.querySelector('output');
const labels = output.dataset;
const numbers = new Intl.NumberFormat(document.documentElement.lang, {
  minimumFractionDigits: 2, maximumFractionDigits: 2
});
const format = cents => numbers.format(cents / 100);
const example = document.querySelector('#example');
if (example) example.textContent = format(13400 / 7);

function calculate() {
  if (!week.checkValidity()) {
    const invalid = inputs.find(input => !input.validity.valid);
    output.value = invalid.labels[0].textContent + ' · ' + invalid.validationMessage;
    return;
  }
  const amounts = inputs.map(input => Math.round(Number(input.value) * 100));
  const total = amounts.reduce((sum, value) => sum + value, 0);
  const high = Math.max(...amounts);
  const days = inputs.filter((_, i) => amounts[i] === high).map(input => input.labels[0].textContent);
  output.value = labels.total + ' ' + format(total) + '\n' + labels.average + ' ' + format(total / 7)
    + (high ? '\n' + labels.high + ' ' + format(high) + ' · ' + days.join(', ') : '');
}

week.oninput = calculate;
week.onreset = () => setTimeout(calculate, 0);
week.onsubmit = event => event.preventDefault();
calculate();
