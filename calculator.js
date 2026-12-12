const week = document.querySelector('#week');
const inputs = Array.from(week.querySelectorAll('input'));
const output = week.querySelector('output');
const format = cents => (cents / 100).toFixed(2);

function calculate() {
  if (!week.checkValidity()) {
    output.value = 'Use amounts from 0 to 999999999 with up to two decimal places.';
    return;
  }
  const amounts = inputs.map(input => Math.round(Number(input.value) * 100));
  const total = amounts.reduce((sum, value) => sum + value, 0);
  const high = Math.max(...amounts);
  const days = inputs.filter((_, i) => amounts[i] === high).map(input => input.labels[0].textContent);
  output.value = 'Weekly total  ' + format(total) + '\nDaily average  ' + format(total / 7)
    + (high ? '\nHighest  ' + format(high) + ' · ' + days.join(', ') : '');
}

week.oninput = calculate;
week.onreset = () => setTimeout(calculate, 0);
week.onsubmit = event => event.preventDefault();
calculate();
