
const mythosColumns = [
  {
    column: 0,
    text: "🐱 Daisy & Elise play with forces, melting dark and loving light.",
    images: [
      "Atlas/LaegnaMythos/DaisyEliseRulingTheCosmos.jpg",
      "Atlas/LaegnaMythos/DaisyEliseRulingTheCosmosB.jpg"
    ]
  },
  {
    column: 1,
    text: "🌳 Each cell is half self, half all, Daisy–Elise roots in one fractal tree.",
    images: [
      "Atlas/LaegnaMythos/FractalFerrieInHologramRootWithIndividualCellsElisesAndDaysies.jpg",
      "Atlas/LaegnaMythos/FractalFerrieInHologramRootWithIndividualCellsElisesAndDaysiesB.jpg"
    ]
  },
  {
    column: 2,
    text: "🌀 Freya’s hologram head holds tiny people, tesimals of cosmic growth.",
    images: [
      "Atlas/LaegnaMythos/FractalHeadOfFreyaCosmosDaysiesAndElises.jpg",
      "Atlas/LaegnaMythos/FractalHeadOfFreyaCosmosDaysiesAndElisesB.jpg"
    ]
  },
  {
    column: 3,
    text: "🌍 Dark-walker Daisy and light-walker Elise guard Freya’s path.",
    images: [
      "Atlas/LaegnaMythos/FreyaDaisyAndElise.jpg",
      "Atlas/LaegnaMythos/FreyaDaisyAndEliseB.jpg"
    ]
  },
  {
    column: 4,
    text: "🐉 Cats and dragons forge IOAE, Tao of four letters and colors.",
    images: [
      "Atlas/LaegnaMythos/LaegnaLettersInLaeTaoSymbolCatsAndDragonsIOAE.jpg",
      "Atlas/LaegnaMythos/LaegnaLettersInLaeTaoSymbolCatsAndDragonsIOAEB.jpg"
    ]
  },
  {
    column: 5,
    text: "🚢 Mathematical cats shape the Ferry and carry Freya into new skies.",
    images: [
      "Atlas/LaegnaMythos/LaegnaShipDaisyEliseMathCatsWithFreyaGoddess.jpg",
      "Atlas/LaegnaMythos/LaegnaShipDaisyEliseMathCatsWithFreyaGoddessB.jpg"
    ]
  }
];

(function(){
  const widget = document.querySelector('.lx-widget');
  const grid   = document.querySelector('.lx-grid');
  const cells  = Array.from(document.querySelectorAll('.lx-cell'));
  const mathText = document.querySelector('.lx-math-text');

  const popup = document.getElementById('lx-popup');
  const popupImg = document.getElementById('lx-popup-img');
  const popupText = document.getElementById('lx-popup-text');

  let currentColumn = null;
  let currentVariant = 0;

  function clearHighlights() {
    cells.forEach(c => {
      c.dataset.active = "0";
      c.dataset.rowActive = "0";
    });
  }

  function update(e){
    const rect = grid.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      widget.classList.remove('lx-active');
      widget.style.setProperty('--lx-phase', '0');
      widget.style.setProperty('--lx-tilt', '0');
      clearHighlights();
      return;
    }

    widget.classList.add('lx-active');

    const nx = (x - rect.left) / rect.width;
    const ny = (y - rect.top) / rect.height;
    const phase = (nx * 180) - 90;
    const tilt  = (ny * 40) - 20;
    widget.style.setProperty('--lx-phase', phase.toFixed(1));
    widget.style.setProperty('--lx-tilt', tilt.toFixed(1));

    clearHighlights();

    const el = document.elementFromPoint(x, y);
    const cell = el && el.closest('.lx-cell');

    if (!cell) return;

    const col = Number(cell.getAttribute('data-col'));
    const row = cell.getAttribute('data-row');

    currentColumn = col;

    mathText.textContent = mythosColumns[col].text;

    cells.forEach(c => {
      if (c.getAttribute('data-row') === row) {
        c.dataset.rowActive = "1";
      }
    });

    cell.dataset.active = "1";

    const img = document.createElement('img');
    img.src = mythosColumns[col].images[row === "0" ? 0 : 1];

    cell.innerHTML = "";
    cell.appendChild(img);
  }

  grid.addEventListener('mousemove', update);
  grid.addEventListener('mouseenter', () => widget.classList.add('lx-active'));
  grid.addEventListener('mouseleave', () => {
    widget.classList.remove('lx-active');
    widget.style.setProperty('--lx-phase', '0');
    widget.style.setProperty('--lx-tilt', '0');
    clearHighlights();
    cells.forEach(c => c.innerHTML = "");
  });

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const col = Number(cell.getAttribute('data-col'));
    const row = Number(cell.getAttribute('data-row'));

    currentColumn = col;
    currentVariant = row;

    popupImg.src = mythosColumns[col].images[row];
    popupText.textContent = mythosColumns[col].text;

    popup.style.display = "flex";

    // ⭐ HIDE SCROLL BUTTON WRAPPER WHEN POPUP OPENS
    document.getElementById('scrollButtonWrapper').style.display = 'none';
  });
});

popup.addEventListener('click', (e) => {
  const rect = popupImg.getBoundingClientRect();
  const x = e.clientX;

  if (x < rect.left || x > rect.right) {
    popup.style.display = "none";

    // ⭐ SHOW SCROLL BUTTON WRAPPER WHEN POPUP CLOSES
    document.getElementById('scrollButtonWrapper').style.display = '';

    return;
  }

  currentVariant = 1 - currentVariant;
  popupImg.src = mythosColumns[currentColumn].images[currentVariant];
});

})();
