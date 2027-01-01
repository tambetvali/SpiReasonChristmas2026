
function showInfo(el) {
  const box = document.getElementById('info-box');
  const title = document.getElementById('info-title');
  const bulletsWrap = document.getElementById('info-bullets');
  const list = document.getElementById('info-list');

  const icon = el.dataset.icon || '';
  const textTitle = el.dataset.title || '';
  const bullets = (el.dataset.bullets || '').trim();

  title.innerHTML = icon + ' ' + textTitle;
  list.innerHTML = '';

  if (bullets.length > 0) {
    bulletsWrap.style.display = 'block';
    box.classList.remove('rounded-bottom');
    bullets.split(',').forEach(item => {
      const li = document.createElement('li');
      li.textContent = item.trim();
      list.appendChild(li);
    });
  } else {
    bulletsWrap.style.display = 'none';
    box.classList.add('rounded-bottom');
  }

  // Show directly, no fade-out
  box.style.display = 'block';
}

function hideInfo() {
  document.getElementById('info-box').style.display = 'none';
}
