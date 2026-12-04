const carousel = document.querySelector(".hero-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const previous = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");
  const dots = [...carousel.parentElement.querySelectorAll(".carousel-dots button")];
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

  function stopTimer() {
    window.clearInterval(timer);
    timer = null;
  }

  function startTimer() {
    stopTimer();
    if (!reducedMotion.matches && !document.hidden && !carousel.querySelector(".carousel-slide:focus-within")) {
      timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
    }
  }

  previous.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    startTimer();
  });
  next.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    startTimer();
  });
  dots.forEach((dot, i) => dot.addEventListener("click", () => {
    showSlide(i);
    startTimer();
  }));

  carousel.addEventListener("focusin", (event) => {
    if (event.target.closest(".carousel-slide")) stopTimer();
  });
  carousel.addEventListener("focusout", () => window.setTimeout(startTimer, 0));
  document.addEventListener("visibilitychange", startTimer);
  reducedMotion.addEventListener?.("change", startTimer);
  showSlide(0);
  startTimer();
}
