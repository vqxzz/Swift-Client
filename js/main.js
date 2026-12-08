(() => {
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toast = document.getElementById("toast");
  let hideTimer;
  document.querySelectorAll("[data-download]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      btn.classList.remove("pressed");
      void btn.offsetWidth;
      btn.classList.add("pressed");
      toast.classList.add("show");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => toast.classList.remove("show"), 3200);
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = [...entry.target.parentElement.children].filter((el) => el.classList.contains("reveal"));
        entry.target.style.transitionDelay = `${Math.min(siblings.indexOf(entry.target), 6) * 60}ms`;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  const heroShot = document.getElementById("shot");
  const flatten = () => heroShot.classList.toggle("flat", window.scrollY > 60);
  window.addEventListener("scroll", flatten, { passive: true });

  const screen = document.getElementById("screen");
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("active")) return;
      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab);
      });
      screen.classList.add("swap");
      setTimeout(() => {
        screen.src = tab.dataset.shot;
        screen.alt = tab.dataset.alt;
        screen.classList.remove("swap");
      }, 200);
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
