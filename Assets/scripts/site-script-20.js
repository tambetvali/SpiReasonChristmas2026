
  (function () {
    const links = document.querySelectorAll('.flavor-link');
    const subtitle = document.querySelector('.infinity-flavors-subtitle');

    function activate(link) {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      subtitle.textContent =
        'Selected flavor: ' + link.getAttribute('data-flavor') + '.';
    }

    links.forEach((link, i) => {
      link.addEventListener('click', () => activate(link));
      if (i === 0) activate(link);  // default active
    });
  })();
