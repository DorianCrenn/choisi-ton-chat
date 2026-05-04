document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => e.stopPropagation());
});
