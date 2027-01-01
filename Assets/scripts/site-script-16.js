
    // Subtle parallax / “living” motion on hover & pointer move
    (function () {
      const section = document.getElementById("bulk-load-botd3");
      if (!section) return;

      const parts = Array.from(section.querySelectorAll(".grim-part"));
      const fractal = section.querySelector(".grim-fractal");

      let pointerX = 0.5;
      let pointerY = 0.5;

      function updateTransforms() {
        const centerX = pointerX - 0.5;
        const centerY = pointerY - 0.5;

        parts.forEach((card, index) => {
          const depth = 6 + index * 2;
          const rotateX = centerY * -depth;
          const rotateY = centerX * depth;
          const translate = centerY * -4;

          card.style.transform =
            "translateY(" + translate + "px) translateZ(12px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
        });

        if (fractal) {
          const fx = centerX * 10;
          const fy = centerY * 10;
          fractal.style.transform =
            "translate3d(" + fx + "px," + fy + "px,0) scale(1.03)";
        }
      }

      function handleMove(e) {
        const rect = section.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        pointerX = Math.max(0, Math.min(1, x));
        pointerY = Math.max(0, Math.min(1, y));
        window.requestAnimationFrame(updateTransforms);
      }

      function resetTransforms() {
        parts.forEach((card) => {
          card.style.transform = "";
        });
        if (fractal) {
          fractal.style.transform = "";
        }
      }

      section.addEventListener("pointermove", handleMove);
      section.addEventListener("pointerleave", resetTransforms);
    })();
  