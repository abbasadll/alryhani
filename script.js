const yearNode = document.querySelector("#year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const landingNode = document.querySelector("#landing");
if (landingNode) {
  window.setTimeout(() => {
    document.body.classList.add("landing-hidden");
    document.body.classList.remove("is-splashing");
  }, 2000);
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
  { threshold: 0.14 }
);

revealItems.forEach((item) => observer.observe(item));

const particlesRoot = document.querySelector("#particles");
if (particlesRoot) {
  const particleCount = 16;
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    const size = (Math.random() * 4 + 2).toFixed(2);
    particle.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.setProperty("--duration", `${(Math.random() * 8 + 10).toFixed(2)}s`);
    particle.style.setProperty("--delay", `${(Math.random() * -18).toFixed(2)}s`);
    particle.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(2)}px`);
    particlesRoot.appendChild(particle);
  }
}

const schoolLogo = document.querySelector(".school-logo");
if (schoolLogo) {
  schoolLogo.addEventListener("error", () => {
    schoolLogo.closest(".logo-wrap")?.classList.add("logo-missing");
  });
}

const rippleTargets = document.querySelectorAll(".ripple-target");
rippleTargets.forEach((target) => {
  if (target.hasAttribute("disabled") || target.getAttribute("aria-disabled") === "true") {
    return;
  }

  target.addEventListener("pointerdown", (event) => {
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    target.appendChild(ripple);

    window.setTimeout(() => {
      ripple.remove();
    }, 700);
  });
});

const hero = document.querySelector(".hero");
if (
  hero &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  let heroRect = hero.getBoundingClientRect();
  let frame = null;
  let nextX = 0;
  let nextY = 0;

  const updateHeroTilt = () => {
    hero.style.transform = `perspective(900px) rotateY(${nextX.toFixed(2)}deg) rotateX(${nextY.toFixed(2)}deg)`;
    frame = null;
  };

  window.addEventListener("resize", () => {
    heroRect = hero.getBoundingClientRect();
  });

  hero.addEventListener("pointermove", (event) => {
    nextX = ((event.clientX - heroRect.left) / heroRect.width - 0.5) * 7;
    nextY = -((event.clientY - heroRect.top) / heroRect.height - 0.5) * 5;
    if (!frame) {
      frame = window.requestAnimationFrame(updateHeroTilt);
    }
  });

  hero.addEventListener("pointerleave", () => {
    hero.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}
