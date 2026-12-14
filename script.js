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

// Aloqa formasi.
// TELEGRAM_URL bo'sh bo'lsa, tayyor xabar Telegram'da ochiladi va tashrifchi "Yuborish"ni bosadi.
// Apps Script havolasi qo'yilsa, xabar avtomatik yuboriladi.
const TELEGRAM_URL = ''; // Google Apps Script "Web app" havolasi (.../exec)
const TELEGRAM_USER = 'Xasanov_Xayrulla';

const form = document.querySelector('.form');
const note = form.querySelector('.form-note');
const button = form.querySelector('button[type="submit"]');

function sendByChat(data) {
  const text = `Assalomu alaykum! Saytingizdan yozyapman.\n\nIsm: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
  window.open(`https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  note.textContent = 'Telegram ochiladi — xabarni yuborish uchun u yerda “Yuborish” tugmasini bosing.';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (!TELEGRAM_URL) return sendByChat(data);

  button.disabled = true;
  note.textContent = 'Yuborilmoqda…';
  try {
    const res = await fetch(TELEGRAM_URL, { method: 'POST', body: new URLSearchParams(data) });
    const result = await res.json();
    if (!result.ok) throw new Error('rad etildi');
    form.reset();
    note.textContent = 'Xabaringiz yuborildi. Rahmat!';
  } catch {
    note.textContent = `Xabar yuborilmadi. ${form.dataset.email} manziliga yozing.`;
  } finally {
    button.disabled = false;
  }
});
