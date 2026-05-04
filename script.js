const filtres = document.querySelectorAll('.filtre');
const cards   = document.querySelectorAll('.card');
const nb      = document.getElementById('nb-affiches');

filtres.forEach(btn => {
  btn.addEventListener('click', () => {
    filtres.forEach(b => b.classList.remove('actif'));
    btn.classList.add('actif');

    const filtre = btn.dataset.filtre;
    let count = 0;

    cards.forEach(card => {
      const match = filtre === 'tous' || card.dataset.age === filtre;
      card.classList.toggle('masque', !match);
      if (match) count++;
    });

    nb.textContent = count;
  });
});
