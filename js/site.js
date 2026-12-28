/* ============================================================================
   SITE UI SCRIPT (js/site.js)
   Handles ONLY interactive UI controls:
   - Footer copyright year
   - Navigation dropdowns (About, Resources, Events)
   - Mobile hamburger menu toggle
   - Hero slider on index.html
   - Contact form demo notice on contact.html
   All page text, images, and Open Graph tags live directly inside each .html file!
   ============================================================================ */

(function () {
  // 1. Auto-update copyright year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Navigation dropdowns
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));
  function closeAllDropdowns(exceptEl) {
    dropdowns.forEach((dd) => {
      if (dd !== exceptEl) {
        dd.classList.remove("open");
        const toggle = dd.querySelector(".nav-dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdowns.forEach((dd) => {
    const toggle = dd.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains("open");
      closeAllDropdowns(willOpen ? dd : null);
      dd.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", function (e) {
    if (!dropdowns.some((dd) => dd.contains(e.target))) {
      closeAllDropdowns(null);
    }
  });

  // 3. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 4. Hero Slider (only runs on index.html where #heroSlider exists)
  const slider = document.getElementById("heroSlider");
  if (slider) {
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".slider-dot"));
    const prevBtn = slider.querySelector(".slider-prev");
    const nextBtn = slider.querySelector(".slider-next");
    if (slides.length > 1) {
      let current = 0;
      let timer = null;
      function goTo(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("active", i === current));
        dots.forEach((d, i) => d.classList.toggle("active", i === current));
      }
      function startAuto() {
        if (timer) clearInterval(timer);
        timer = setInterval(() => goTo(current + 1), 6500);
      }
      if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
      if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });
      dots.forEach((dot, i) => dot.addEventListener("click", () => { goTo(i); startAuto(); }));
      startAuto();
    }
  }

  // 5. Contact Form message (connect to Formspree or your backend when ready)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const status = document.getElementById("formStatus");
      if (status) {
        status.textContent = "Thank you. Connect this form to your server endpoint or email service (e.g., Formspree or PHP mailer) to receive submissions.";
      }
      form.reset();
    });
  }
})();
