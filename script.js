function choisir(card) {
  const emoji = card.querySelector('.emoji').textContent;
  const nom   = card.querySelector('h2').textContent;
  const desc  = card.querySelector('p').textContent;

  document.getElementById('modal-emoji').textContent = emoji;
  document.getElementById('modal-nom').textContent   = nom;
  document.getElementById('modal-desc').textContent  = desc;

  document.getElementById('overlay').classList.remove('hidden');
}

function fermer() {
  document.getElementById('overlay').classList.add('hidden');
}

document.getElementById('overlay').addEventListener('click', function (e) {
  if (e.target === this) fermer();
});
