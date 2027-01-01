
document.querySelectorAll('.thumb-btn').forEach(btn => {
  const img = btn.dataset.img;

  /* Set thumbnail image */
  btn.style.setProperty('--thumb-img', `url(${img})`);
  btn.addEventListener('mouseenter', () => {
    btn.style.setProperty('--thumb-img', `url(${img})`);
    btn.style.backgroundImage = 'none';
  });

  /* Inject image into CSS pseudo-element */
  btn.addEventListener('mouseover', () => {
    btn.style.setProperty('--thumb-img', `url(${img})`);
    btn.style.setProperty('--thumb-img', `url(${img})`);
    btn.style.setProperty('--thumb-img', `url(${img})`);
  });

  /* Clicking opens the image */
  btn.addEventListener('click', () => {
    window.open(img, '_blank');
  });
});

/* Apply CSS variable to pseudo-element */
const style = document.createElement('style');
style.innerHTML = `
.thumb-btn::after {
  background-image: var(--thumb-img);
}
`;
document.head.appendChild(style);
