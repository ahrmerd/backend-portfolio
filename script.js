const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setupTerminal() {
  const termEl = document.querySelector("[data-typewriter]");
  if (!termEl) return;

  const rawLines = termEl.textContent.split("\n");
  termEl.textContent = "";

  const cursor = document.createElement("span");
  cursor.className = "terminal-cursor";

  function appendLine(line) {
    const span = document.createElement("span");
    span.className = line.startsWith("$") ? "prompt-line" : "out-line";
    span.textContent = line;
    return span;
  }

  if (prefersReducedMotion) {
    rawLines.forEach((line, index) => {
      termEl.appendChild(appendLine(line));
      if (index < rawLines.length - 1) termEl.appendChild(document.createTextNode("\n"));
    });
    termEl.appendChild(cursor);
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let currentSpan;

  function typeNext() {
    if (lineIndex >= rawLines.length) {
      termEl.appendChild(cursor);
      return;
    }

    const line = rawLines[lineIndex];

    if (charIndex === 0) {
      currentSpan = appendLine("");
      currentSpan.classList.add(line.startsWith("$") ? "prompt-line" : "out-line");
      termEl.appendChild(currentSpan);
    }

    if (charIndex < line.length) {
      currentSpan.textContent += line[charIndex];
      charIndex += 1;
      setTimeout(typeNext, line.startsWith("$") ? 26 : 12);
    } else {
      termEl.appendChild(document.createTextNode("\n"));
      lineIndex += 1;
      charIndex = 0;
      setTimeout(typeNext, 180);
    }
  }

  typeNext();
}

setupTerminal();

const sections = document.querySelectorAll("[data-animate]");
const navLinks = document.querySelectorAll("nav a");

if ("IntersectionObserver" in window) {
  document.body.classList.add("animations-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );

  sections.forEach((section) => observer.observe(section));
} else {
  sections.forEach((section) => section.classList.add("visible"));
}

function updateActiveNav() {
  let current = "";

  document.querySelectorAll("section[id]").forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 3) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();
