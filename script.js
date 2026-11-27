
// ========================================
// MUHAMMAD WASEEM PORTFOLIO
// Interactive JavaScript
// ========================================

const $ = (selector, scope = document) =>
  scope.querySelector(selector);

const $$ = (selector, scope = document) =>
  [...scope.querySelectorAll(selector)];


// ========================================
// 1. SCROLL REVEAL ANIMATIONS
// ========================================

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

$$(".reveal").forEach(element => {

  revealObserver.observe(element);

});


// ========================================
// 2. ANIMATED SKILL BARS
// ========================================

const skillPanel = $(".skill-bars");

if (skillPanel) {

  $$(".skill-track span", skillPanel).forEach(bar => {

    bar.style.setProperty(
      "--skill-width",
      bar.dataset.width
    );

  });

  const skillObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          skillPanel.classList.add("in-view");

          skillObserver.disconnect();

        }

      });

    },
    {
      threshold: 0.3
    }
  );

  skillObserver.observe(skillPanel);

}


// ========================================
// 3. MOBILE NAVIGATION
// ========================================

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle?.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

});


// Close mobile menu after clicking a link.

$$(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle?.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


// ========================================
// 4. ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections = $$("main section[id]");

const navObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        $$(".nav-link").forEach(link => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") ===
            `#${entry.target.id}`
          );

        });

      }

    });

  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach(section => {

  navObserver.observe(section);

});


// ========================================
// 5. PROJECT CATEGORY FILTER
// ========================================

$$(".filter-button").forEach(button => {

  button.addEventListener("click", () => {

    // Remove active class from all filters.

    $$(".filter-button").forEach(item => {

      item.classList.remove("active");

    });

    // Activate selected filter.

    button.classList.add("active");

    const filter = button.dataset.filter;

    // Filter projects.

    $$(".project-card").forEach(card => {

      const categories =
        card.dataset.category.split(" ");

      const shouldHide =
        filter !== "all" &&
        !categories.includes(filter);

      card.classList.toggle(
        "is-hidden",
        shouldHide
      );

    });

  });

});


// ========================================
// 6. 3D PROJECT CARD TILT EFFECT
// ========================================

const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (canHover) {

  $$(".tilt-card").forEach(card => {

    card.addEventListener("mousemove", event => {

      const rect = card.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width;

      const y =
        (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 9;

      const rotateX = (0.5 - y) * 8;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-4px)
      `;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform = "";

    });

  });


  // ========================================
  // 7. MOUSE FOLLOWING NEON GLOW
  // ========================================

  const glow = $(".cursor-glow");

  window.addEventListener("pointermove", event => {

    if (glow) {

      glow.style.left = `${event.clientX}px`;

      glow.style.top = `${event.clientY}px`;

    }

  }, {
    passive: true
  });

}


// ========================================
// 8. DARK / LIGHT MODE
// ========================================

const themeToggle = $("#themeToggle");

const savedTheme = localStorage.getItem(
  "mw-portfolio-theme"
);

// Load previously selected theme.

if (savedTheme === "light") {

  document.body.classList.add("light-theme");

  themeToggle?.setAttribute(
    "aria-label",
    "Switch to dark mode"
  );

}


// Toggle theme.

themeToggle?.addEventListener("click", () => {

  document.body.classList.toggle("light-theme");

  const isLight =
    document.body.classList.contains("light-theme");

  localStorage.setItem(
    "mw-portfolio-theme",
    isLight ? "light" : "dark"
  );

  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode"
  );

});


// ========================================
// 9. CONTACT FORM SUCCESS POPUP
// ========================================

const contactForm = $("#contactForm");

const successToast = $("#successToast");

let toastTimer;

contactForm?.addEventListener("submit", event => {

  event.preventDefault();

  // Validate required fields.

  if (!contactForm.reportValidity()) {

    return;

  }

  // Display success notification.

  successToast?.classList.add("show");

  // Clear previous timeout.

  window.clearTimeout(toastTimer);

  // Hide popup after 3.8 seconds.

  toastTimer = window.setTimeout(() => {

    successToast?.classList.remove("show");

  }, 3800);

  // Reset form.

  contactForm.reset();

});


// ========================================
// 10. AUTOMATIC FOOTER YEAR
// ========================================

$("#year").textContent =
  new Date().getFullYear();


// ========================================
// END OF MUHAMMAD WASEEM PORTFOLIO
// ========================================
