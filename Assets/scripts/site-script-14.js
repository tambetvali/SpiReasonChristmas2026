
    (function () {
      const panel = document.querySelector(".hologram-panel");
      const fractal = document.querySelector(".hologram-fractal-layer");
      if (!panel || !fractal) return;

      panel.addEventListener("pointermove", function (e) {
        const rect = panel.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = y * -6;
        const rotateY = x * 6;
        fractal.style.transform =
          "translate3d(" + x * 18 + "px," + y * 18 + "px,0) rotateX(" +
          rotateX + "deg) rotateY(" + rotateY + "deg)";
      });

      panel.addEventListener("pointerleave", function () {
        fractal.style.transform = "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)";
      });
    })();
  