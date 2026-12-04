const archiveCarousel = document.querySelector(".archive-carousel");

if (archiveCarousel) {
  const slides = [...archiveCarousel.querySelectorAll(".archive-slide")];
  const previous = archiveCarousel.querySelector(".archive-prev");
  const next = archiveCarousel.querySelector(".archive-next");
  const dots = [...archiveCarousel.parentElement.querySelectorAll(".archive-dots button")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let timer = null;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
  }

  function startTimer() {
    window.clearInterval(timer);
    if (!reducedMotion.matches && !document.hidden && !archiveCarousel.matches(":hover, :focus-within")) {
      timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
    }
  }

  previous.addEventListener("click", () => { showSlide(activeIndex - 1); startTimer(); });
  next.addEventListener("click", () => { showSlide(activeIndex + 1); startTimer(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startTimer(); }));
  archiveCarousel.addEventListener("mouseenter", () => window.clearInterval(timer));
  archiveCarousel.addEventListener("mouseleave", startTimer);
  archiveCarousel.addEventListener("focusin", () => window.clearInterval(timer));
  archiveCarousel.addEventListener("focusout", () => window.setTimeout(startTimer, 0));
  document.addEventListener("visibilitychange", startTimer);
  reducedMotion.addEventListener?.("change", startTimer);
  showSlide(0);
  startTimer();
}
