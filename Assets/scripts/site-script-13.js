
document.addEventListener("DOMContentLoaded", () => {
    const infoBox = document.createElement("div");
    infoBox.id = "infoBox";
    document.body.appendChild(infoBox);
});

function showPDFInfo(el, evt) {
    const infoBox = document.getElementById("infoBox");
    if (!infoBox) return;

    const icon = el.dataset.icon || "";
    const title = el.dataset.title || "";
    const intro = el.dataset.intro || "";
    const bullets = (el.dataset.bullets || "").split(",");

    infoBox.innerHTML = `
        <div class="icon">${icon}</div>
        <div class="title">${title}</div>
        <div class="intro">${intro}</div>
        <ul>${bullets.filter(b => b.trim()).map(b => `<li>${b.trim()}</li>`).join("")}</ul>
    `;

    // Make visible first so height is measurable
    infoBox.style.opacity = "1";
    infoBox.style.transform = "translateY(0) scale(1)";

    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const eventY = evt && typeof evt.clientY === "number"
        ? evt.clientY
        : (rect.top + rect.bottom) / 2;

    let top;

    if (eventY < windowHeight / 2) {
        // Cursor in upper half → show below
        top = rect.bottom + 12;
    } else {
        // Cursor in lower half → show above
        const boxHeight = infoBox.offsetHeight || 80;
        top = rect.top - boxHeight - 12;
    }

    // Keep inside viewport
    const minTop = windowHeight * 0.05;
    const maxTop = windowHeight * 0.95 - infoBox.offsetHeight;
    top = Math.max(minTop, Math.min(maxTop, top));

    infoBox.style.top = `${top}px`;
}

function hidePDFInfo() {
    const infoBox = document.getElementById("infoBox");
    if (!infoBox) return;

    infoBox.style.opacity = "0";
    infoBox.style.transform = "translateY(10px) scale(0.96)";
}
