document.addEventListener("DOMContentLoaded", () => {
  // Плавное появление секций и карточек
  const revealElements = document.querySelectorAll(
    ".section-heading, .project, .service-card, .workflow-card, .advantage-card, .contact, .hero-content, .hero-visual"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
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

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // Плавное появление карточек с небольшим эффектом задержки
  document.querySelectorAll(".projects-grid, .services-grid, .workflow-grid, .advantages-grid")
    .forEach(grid => {
      const cards = grid.children;

      Array.from(cards).forEach((card, index) => {
        card.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
      });
    });

  // Подсветка перехода к секциям при прокрутке
  const navLinks = document.querySelectorAll(".nav a");

  const sections = document.querySelectorAll(
    "#works, #services, #workflow, #contact"
  );

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => {
              link.classList.remove("active");
            });

            const activeLink = document.querySelector(
              `.nav a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
              activeLink.classList.add("active");
            }
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }
});