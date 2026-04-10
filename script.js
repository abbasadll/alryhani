const yearNode = document.querySelector("#year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const delay = Number(entry.target.dataset.delay || 0);
      window.setTimeout(() => {
        entry.target.classList.add("show");
      }, delay * 1000);

      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

const particlesRoot = document.querySelector("#particles");
if (particlesRoot) {
  const particleCount = 34;
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    const size = (Math.random() * 4 + 2).toFixed(2);
    particle.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.setProperty("--duration", `${(Math.random() * 10 + 11).toFixed(2)}s`);
    particle.style.setProperty("--delay", `${(Math.random() * -18).toFixed(2)}s`);
    particle.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(2)}px`);
    particlesRoot.appendChild(particle);
  }
}

const cards = document.querySelectorAll(".link-card");
cards.forEach((card) => {
  card.addEventListener("pointerdown", (event) => {
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    card.appendChild(ripple);

    window.setTimeout(() => {
      ripple.remove();
    }, 700);
  });
});

const hero = document.querySelector(".hero");
if (hero) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    hero.style.transform = `perspective(900px) rotateY(${x.toFixed(2)}deg) rotateX(${(-y).toFixed(2)}deg)`;
  });

  hero.addEventListener("pointerleave", () => {
    hero.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}
