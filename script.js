const typedPhrases = [
  "zero-touch platform provisioning",
  "GitOps delivery with safe rollbacks",
  "multi-cloud Kubernetes paved paths",
  "observability that shortens triage",
  "developer tooling teams actually use"
];

const typedText = document.querySelector("#typed-text");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedText) return;

  const phrase = typedPhrases[phraseIndex];
  const nextText = deleting ? phrase.slice(0, charIndex - 1) : phrase.slice(0, charIndex + 1);
  typedText.textContent = nextText;
  charIndex = deleting ? charIndex - 1 : charIndex + 1;

  let delay = deleting ? 34 : 58;
  if (!deleting && charIndex === phrase.length) {
    delay = 1350;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % typedPhrases.length;
    delay = 360;
  }

  window.setTimeout(typeLoop, delay);
}

typeLoop();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

const metricObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const value = Number(entry.target.dataset.count);
      const duration = 1100;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = value * eased;
        entry.target.textContent = value % 1 ? numberFormatter.format(current) : Math.round(current);
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          entry.target.textContent = value % 1 ? numberFormatter.format(value) : Math.round(value);
        }
      }

      requestAnimationFrame(update);
      metricObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.8 }
);

document.querySelectorAll("[data-count]").forEach((metric) => metricObserver.observe(metric));

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const id = anchor.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
