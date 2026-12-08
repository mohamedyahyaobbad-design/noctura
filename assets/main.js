// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Formulaire de contact : ouvre la messagerie avec le message pré-rempli
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Nom : ${d.get('nom')}\nE-mail : ${d.get('email')}\nTéléphone : ${d.get('tel')}\n\n${d.get('message')}`;
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Contact NOCTURA')}&body=${encodeURIComponent(body)}`;
  });
}
