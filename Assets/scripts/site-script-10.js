
    function triggerLaegnaSymbol() {
      const trigger = document.getElementById('laegnaTrigger');
      const symbol = document.getElementById('laegnaSymbol');
      const rect = trigger.getBoundingClientRect();
      symbol.style.top = (rect.top + window.scrollY) + 'px';
      symbol.style.animation = 'none';
      void symbol.offsetWidth; // force reflow
      symbol.style.animation = 'flashGrowFade 3.5s ease-in-out forwards';
    }
  