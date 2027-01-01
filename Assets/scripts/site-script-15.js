
// FRACTAL HOLOGRAM ANIMATION
const canvas = document.getElementById("fractalCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let t = 0;
function drawFractal() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;

    for (let i = 0; i < 120; i++) {
        const x = w/2 + Math.sin(i*0.15 + t*0.01) * (i*3);
        const y = h/2 + Math.cos(i*0.12 + t*0.013) * (i*3);

        ctx.beginPath();
        ctx.arc(x, y, 6 + Math.sin(t*0.02 + i)*3, 0, Math.PI*2);
        ctx.fillStyle = `hsla(${(i*6 + t)%360}, 70%, 65%, 0.25)`;
        ctx.fill();
    }

    t += 1.5;
    requestAnimationFrame(drawFractal);
}
drawFractal();
