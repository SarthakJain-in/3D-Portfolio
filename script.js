/* ============================================
   SARTHAK SPACE — Interactive Scripts
   Dark Brutalist × Luxury Minimalism
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // --- Cursor Glow Follow ---
  const cursorGlow = document.getElementById("cursorGlow");
  let mouseX = 0,
    mouseY = 0;
  let glowX = 0,
    glowY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // --- Magnetic effect on nav links ---
  const magneticElements = document.querySelectorAll(
    ".nav-link, .hire-btn, .logo",
  );

  magneticElements.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0, 0)";
      el.style.transition =
        "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    });

    el.addEventListener("mouseenter", () => {
      el.style.transition = "none";
    });
  });

  // --- Parallax on hero title with mouse ---
  const heroTitle = document.getElementById("hero-title");
  const splineContainer = document.getElementById("spline-container");

  document.addEventListener("mousemove", (e) => {
    const xPercent = (e.clientX / window.innerWidth - 0.5) * 2;
    const yPercent = (e.clientY / window.innerHeight - 0.5) * 2;

    if (heroTitle) {
      heroTitle.style.transform = `translate(${xPercent * 8}px, ${yPercent * 4}px)`;
    }

    if (splineContainer) {
      splineContainer.style.transform = `translate(${xPercent * -15}px, ${yPercent * -15}px)`;
    }
  });

  // --- Smooth scroll for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // --- Text scramble effect on hover (hero lines) ---
  const heroLines = document.querySelectorAll(".hero-line");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789×✦◆";

  heroLines.forEach((line) => {
    const originalText = line.textContent;
    let isAnimating = false;

    line.addEventListener("mouseenter", () => {
      if (isAnimating) return;
      isAnimating = true;

      let iteration = 0;
      const maxIterations = originalText.length;

      const interval = setInterval(() => {
        line.textContent = originalText
          .split("")
          .map((char, index) => {
            if (index < iteration) return originalText[index];
            if (char === " ") return " ";
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        iteration += 1 / 2;

        if (iteration >= maxIterations) {
          clearInterval(interval);
          line.textContent = originalText;
          isAnimating = false;
        }
      }, 30);
    });
  });

  // --- Console branding ---
  console.log(
    "%c✦ SARTHAK SPACE",
    'color: #E0E0E0; font-size: 24px; font-weight: bold; font-family: "Bebas Neue", monospace; background: #000; padding: 8px 16px;',
  );
  console.log(
    "%cFull Stack Web Developer",
    'color: #888; font-size: 12px; font-family: "Space Mono", monospace;',
  );

  // --- Scroll Animations (Intersection Observer) ---
  const fadeUpObserverOptions = {
    root: null,
    rootMargin: "-50px",
    threshold: 0.1,
  };

  const fadeUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, fadeUpObserverOptions);

  document.querySelectorAll(".fade-up").forEach((el) => {
    fadeUpObserver.observe(el);
  });
});
