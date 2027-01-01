
          const line = document.getElementById('neonline');
          const cap = document.getElementById('captionbox');
          let anim;
      
          function showNeon(btn) {
            clearInterval(anim);
            line.style.opacity = '1';
            cap.style.opacity = '1';
      
            let gradient, text;
            if (btn === 0) {
              gradient = 'linear-gradient(90deg, darkblue, black, darkviolet, darkblue)';
              text = '🌌 Summary of All';
            } else if (btn === 1) {
              gradient = 'linear-gradient(90deg, red, orange, red)';
              text = '☯ Mind & Body';
            } else if (btn === 2) {
              gradient = 'linear-gradient(90deg, cyan, magenta, cyan)';
              text = '🤖 Robot & AI';
            } else if (btn === 3) {
              gradient = 'linear-gradient(90deg, indigo, violet, indigo)';
              text = '∞ Infinity & Zero';
            }
      
            line.style.background = gradient;
            cap.innerHTML = text;
      
            let i = 0;
            anim = setInterval(() => {
              i += 5;
              line.style.backgroundPosition = i + 'px 0';
              line.style.filter = 'brightness(' + (1.3 + 0.2*Math.sin(i/15)) + ')';
            }, 50);
          }
      
          function hideNeon() {
            line.style.opacity = '0';
            cap.style.opacity = '0';
            clearInterval(anim);
            line.style.filter = 'none';
          }
        