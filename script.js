document.getElementById("current-host").textContent = window.location.host || "localhost";

function updateClock() {
  const now = new Date();
  document.getElementById("clock-val").textContent = now.toLocaleTimeString("fr-FR");
}
updateClock();
setInterval(updateClock, 1000);

document.getElementById("theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

document.getElementById("btn-check").addEventListener("click", async () => {
  const el = document.getElementById("latency-val");
  const start = performance.now();
  try {
    await fetch(window.location.href, { cache: "no-store" });
    const ms = Math.max(1, Math.round(performance.now() - start));
    el.textContent = `${ms} ms (OK)`;
  } catch {
    el.textContent = "Erreur";
  }
});
