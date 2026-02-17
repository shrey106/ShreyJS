// Navbar background on scroll
window.onscroll = function () {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  if (window.scrollY > 40) {
    nav.classList.add("navbar-scrolled");
  } else {
    nav.classList.remove("navbar-scrolled");
  }
};

// Countdown timer to event start (Nov 15, 2026)
(function () {
  const daysEl = document.getElementById("count-days");
  const hoursEl = document.getElementById("count-hours");
  const minsEl = document.getElementById("count-mins");
  const secsEl = document.getElementById("count-secs");
  const labelEl = document.querySelector(".countdown-label");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const eventStart = new Date("2026-11-15T09:00:00+04:00"); // Dubai local time (approx)

  function updateCountdown() {
    const now = new Date();
    const diff = eventStart.getTime() - now.getTime();

    const dayMs = 24 * 60 * 60 * 1000;
    const hourMs = 60 * 60 * 1000;
    const minMs = 60 * 1000;

    const days = Math.floor(diff / dayMs);
    const hours = Math.floor((diff % dayMs) / hourMs);
    const mins = Math.floor((diff % hourMs) / minMs);
    const secs = Math.floor((diff % minMs) / 1000);

    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "0";
      minsEl.textContent = "0";
      secsEl.textContent = "0";
      if (labelEl) {
        labelEl.textContent = "LIVE NOW";
      }
      clearInterval(intervalId);
      return;
    }

    daysEl.textContent = String(days);
    hoursEl.textContent = hours.toString().padStart(2, "0");
    minsEl.textContent = mins.toString().padStart(2, "0");
    secsEl.textContent = secs.toString().padStart(2, "0");
  }

  const intervalId = setInterval(updateCountdown, 1000);
  updateCountdown();
})();

