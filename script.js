// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("actionBtn");
  const output = document.getElementById("outputText");

  btn.addEventListener("click", () => {
    output.textContent = "🎯 JavaScript is LIVE — interaction successful!";
    btn.style.backgroundColor = "#00bfa6";
    btn.style.transform = "scale(1.2)";
    setTimeout(() => (btn.style.transform = "scale(1)"), 300);
  });
});
