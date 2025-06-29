export function applyClassOnVisible(
  selector: string,
  className = "animate",
  options = { threshold: 0.1, rootMargin: "0px" }
) {
  const elements = document.querySelectorAll(selector);

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(className);
        obs.unobserve(entry.target);
      }
    });
  }, options);

  elements.forEach((el) => observer.observe(el));
}
