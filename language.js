// The links and native disclosure also work without JavaScript.
const languages = document.querySelector('.locale');
languages.addEventListener('toggle', () => {
  if (languages.open) {
    const list = languages.querySelector('nav');
    const current = list.querySelector('[aria-current]');
    list.scrollTop = current.offsetTop - list.clientHeight / 2;
  }
});
document.addEventListener('click', event => {
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('focusin', event => {
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && languages.open) {
    languages.open = false;
    languages.querySelector('summary').focus();
  }
});
