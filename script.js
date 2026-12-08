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

const countdowns = Array.from(document.querySelectorAll("[data-countdown]"), (element) => {
  const display = element.querySelector("strong");
  const values = ["Days", "Hours", "Minutes", "Seconds"].map((label) => {
    const unit = document.createElement("span");
    unit.className = "countdown-unit";
    const value = document.createElement("span");
    const caption = document.createElement("small");
    caption.textContent = label;
    unit.append(value, caption);
    display.append(unit);
    return value;
  });
  return {
    element,
    values,
    startsAt: Date.parse(document.querySelector(element.dataset.countdown).dateTime),
  };
});

function updateCountdowns() {
  const now = Date.now();
  let hasUpcomingEvent = false;

  for (const { element, values, startsAt } of countdowns) {
    const secondsLeft = Math.ceil((startsAt - now) / 1000);
    element.hidden = secondsLeft <= 0;
    if (element.hidden) continue;

    hasUpcomingEvent = true;
    const days = Math.floor(secondsLeft / 86400);
    const hours = Math.floor(secondsLeft / 3600) % 24;
    const minutes = Math.floor(secondsLeft / 60) % 60;
    const seconds = secondsLeft % 60;
    [days, hours, minutes, seconds].forEach((value, index) => {
      values[index].textContent = String(value).padStart(2, "0");
    });
  }

  if (hasUpcomingEvent) window.setTimeout(updateCountdowns, 1000);
}

updateCountdowns();
