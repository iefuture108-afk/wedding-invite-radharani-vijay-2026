// Simple countdown to 15 Dec 2026
const weddingDate = new Date("December 15, 2026 16:00:00").getTime();
const timerEl = document.getElementById("timer");
if (timerEl) {
  setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    if (distance < 0) {
      timerEl.innerHTML = "The big day is here!";
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    timerEl.innerHTML = `${days} days · ${hours} hours · ${mins} mins`;
  }, 1000);
}

// RSVP form dummy handler
const form = document.getElementById("rsvp-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your RSVP has been recorded. We can't wait to celebrate with you!");
    form.reset();
  });
}
