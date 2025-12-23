document.querySelector('.list').addEventListener('click', (event) => {
  if (!event.target.closest('.line__title')) return;
  let lineSubtitle = event.target
    .closest('.line')
    .querySelector('.list__hidden');
  if (
    lineSubtitle.style.display === 'none' ||
    lineSubtitle.style.display === ''
  ) {
    lineSubtitle.style.display = 'block';
  } else {
    lineSubtitle.style.display = 'none';
  }
});
