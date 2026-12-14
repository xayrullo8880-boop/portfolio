// Mobil menyu
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Aloqa formasi: hozircha foydalanuvchining pochta dasturini ochadi
const form = document.querySelector('.form');
const note = form.querySelector('.form-note');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio: ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
  window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
  note.textContent = 'Pochta dasturingiz ochiladi — xabarni o‘sha yerdan yuboring.';
});
