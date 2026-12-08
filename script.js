const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const countdowns = Array.from(document.querySelectorAll("[data-countdown]"), (element) => ({
  element,
  display: element.querySelector("strong"),
  startsAt: Date.parse(document.querySelector(element.dataset.countdown).dateTime),
}));

function updateCountdowns() {
  const now = Date.now();
  let hasUpcomingEvent = false;

  for (const { element, display, startsAt } of countdowns) {
    const secondsLeft = Math.ceil((startsAt - now) / 1000);
    element.hidden = secondsLeft <= 0;
    if (element.hidden) continue;

    hasUpcomingEvent = true;
    const days = Math.floor(secondsLeft / 86400);
    const hours = Math.floor(secondsLeft / 3600) % 24;
    const minutes = Math.floor(secondsLeft / 60) % 60;
    const seconds = secondsLeft % 60;
    display.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  if (hasUpcomingEvent) window.setTimeout(updateCountdowns, 1000);
}

updateCountdowns();
