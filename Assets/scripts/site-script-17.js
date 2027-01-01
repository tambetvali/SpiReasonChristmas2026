
    (function() {
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.getElementById("spireasonCube");

      const svgWidth = svg.clientWidth;
      const svgHeight = svg.clientHeight;

      svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);

      const cubeSize = Math.min(svgWidth, svgHeight) * 0.4;
      const origin = {
        x: svgWidth / 2 - cubeSize / 2 - 40,  // shift left
        y: svgHeight / 2 + cubeSize / 2 + 25
      };
      const axes = {
        X: {x: cubeSize, y: 0},
        Y: {x: 0, y: -cubeSize},
        Z: {x: cubeSize/2, y: -cubeSize/2}
      };

      const vertices = [
        "OOO","OOA","OAO","OAA","AOO","AOA","AAO","AAA"
      ];

      function getVertexPos(coord) {
        let x = origin.x;
        let y = origin.y;
        if(coord[1]==='A') x += axes.X.x;
        if(coord[2]==='A') y += axes.Y.y;
        if(coord[0]==='A') { x += axes.Z.x; y += axes.Z.y; }
        return {x,y};
      }

      function hammingEdges(vs){
        const edges = [];
        for(let i=0;i<vs.length;i++){
          for(let j=i+1;j<vs.length;j++){
            let diff=0;
            for(let k=0;k<3;k++){ if(vs[i][k]!==vs[j][k]) diff++; }
            if(diff===1) edges.push([i,j]);
          }
        }
        return edges;
      }

      const edges = hammingEdges(vertices);
      edges.forEach(([i,j])=>{
        const v1 = getVertexPos(vertices[i]);
        const v2 = getVertexPos(vertices[j]);
        const line = document.createElementNS(svgNS,"line");
        line.setAttribute("x1",v1.x);
        line.setAttribute("y1",v1.y);
        line.setAttribute("x2",v2.x);
        line.setAttribute("y2",v2.y);
        line.setAttribute("class","spireason-edge");
        svg.appendChild(line);
      });

      vertices.forEach(coord=>{
        const pos = getVertexPos(coord);
        const g = document.createElementNS(svgNS,"g");
        g.setAttribute("class","spireason-vertex");

        // Original circle colors
        let circleColor;
        if(coord[0]==='A') circleColor="#3cb371"; // Z=Science
        else if(coord[1]==='A') circleColor="#a67c52"; // X=Mundane
        else if(coord[2]==='A') circleColor="#ffd700"; // Y=Paradise
        else circleColor="#6e5849"; // OOO

        const circle = document.createElementNS(svgNS,"circle");
        circle.setAttribute("cx", pos.x);
        circle.setAttribute("cy", pos.y);
        circle.setAttribute("r", 10);
        circle.setAttribute("fill", circleColor);
        g.appendChild(circle);

        // Letters with background boxes
        coord.split("").forEach((letter,i)=>{
          const spacing = 15; // more space between letters
          const x = pos.x + (i-1)*spacing;
          const y = pos.y + 15; // below circle

          // background rectangle
          const rect = document.createElementNS(svgNS,"rect");
          rect.setAttribute("x", x - 7); // padding
          rect.setAttribute("y", y - 1);
          rect.setAttribute("width", 14);
          rect.setAttribute("height", 18);
          rect.setAttribute("fill", letter==='A' ? "#0000ff" : "#ffff00"); // A=blue, O=yellow
          g.appendChild(rect);

          // letter text
          const letterElem = document.createElementNS(svgNS,"text");
          letterElem.setAttribute("x", x);
          letterElem.setAttribute("y", y);
          letterElem.setAttribute("class","spireason-letter");
          letterElem.setAttribute("fill", letter==='A' ? "#ff2400" : "#006400");
          letterElem.textContent = letter;
          g.appendChild(letterElem);
          
          // --- ZXY second row ---
          const axesLetters = ["Z","X","Y"];
          const axisLetter = axesLetters[i];
          
          const lowerY = y + 18; // position below first row
          
          // background rectangle
          const rect2 = document.createElementNS(svgNS,"rect");
          rect2.setAttribute("x", x - 7);
          rect2.setAttribute("y", lowerY - 1);
          rect2.setAttribute("width", 14);
          rect2.setAttribute("height", 18);
          
          // A -> capital white on black
          // O -> lowercase black on white
          if(letter === 'A'){
            rect2.setAttribute("fill", "#000000");
          }else{
            rect2.setAttribute("fill", "#ffffff");
          }
          
          g.appendChild(rect2);
          
          // text element
          const axisElem = document.createElementNS(svgNS,"text");
          axisElem.setAttribute("x", x);
          axisElem.setAttribute("y", lowerY);
          axisElem.setAttribute("class","spireason-letter");
          
          if(letter === 'A'){
            axisElem.setAttribute("fill", "#ffffff");
            axisElem.textContent = axisLetter; // uppercase
          }else{
            axisElem.setAttribute("fill", "#000000");
            axisElem.textContent = axisLetter.toLowerCase(); // lowercase
          }

g.appendChild(axisElem);
        });

        svg.appendChild(g);
      });
    })();
  