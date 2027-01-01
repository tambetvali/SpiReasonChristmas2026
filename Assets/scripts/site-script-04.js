
  document.addEventListener("DOMContentLoaded", () => {
    const summaryBox = document.createElement("div");
    summaryBox.id = "hover-summary-box";
    document.querySelector(".chatbot-container, .hover-summary").after(summaryBox);
  
    const introBlock = document.querySelector(
      'div[style*="Laegna is an architecture"]'
    );
  
    document.querySelectorAll(".chatbot-link, .hover-summary").forEach(btn => {
      btn.addEventListener("mouseenter", () => {
        const text = btn.dataset.summary || "";
        const icon = btn.dataset.icon || "";
        const color = btn.dataset.color || "#333";
  
        summaryBox.style.display = "block";
        summaryBox.style.color = color;
        summaryBox.innerHTML = `${icon} ${text}`;
  
        if (introBlock) introBlock.classList.add("intro-hidden");
      });
  
      btn.addEventListener("mouseleave", () => {
        summaryBox.style.display = "none";
        if (introBlock) introBlock.classList.remove("intro-hidden");
      });
    });
  });
  