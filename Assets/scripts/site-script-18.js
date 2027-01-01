
    (function(){
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.getElementById("spireasonFractal");

      const width = svg.clientWidth;
      const height = svg.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

      const colors = ["#ff2400","#3cb371","#a67c52","#ffd700"]; // hell, science, mundane, paradise

      // Fractal-like pattern: recursive triangles
      function drawFractal(x, y, size, depth){
        if(depth === 0) return;
        const color = colors[Math.floor(Math.random()*colors.length)];
        const points = [
          [x, y],
          [x + size/2, y + size],
          [x - size/2, y + size]
        ];
        const poly = document.createElementNS(svgNS,"polygon");
        poly.setAttribute("points", points.map(p=>p.join(",")).join(" "));
        poly.setAttribute("fill", color);
        poly.setAttribute("fill-opacity", 0.4);
        svg.appendChild(poly);

        drawFractal(x, y + size/2, size/2, depth-1);
        drawFractal(x + size/4, y + size/2, size/2, depth-1);
        drawFractal(x - size/4, y + size/2, size/2, depth-1);
      }

      drawFractal(width/2, 50, width/4, 5);

      // Additional swirling circles for hologram effect
      for(let i=0;i<15;i++){
        const circle = document.createElementNS(svgNS,"circle");
        circle.setAttribute("cx", Math.random()*width);
        circle.setAttribute("cy", Math.random()*height);
        circle.setAttribute("r", 10 + Math.random()*30);
        circle.setAttribute("fill", colors[Math.floor(Math.random()*colors.length)]);
        circle.setAttribute("fill-opacity", 0.1 + Math.random()*0.2);
        svg.appendChild(circle);
      }
    })();
  