// Portfolio JavaScript functionality

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Active Navigation Link
  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");
      const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach((link) => link.classList.remove("active"));
        if (navLink) {
          navLink.classList.add("active");
        }
      }
    });
  }

  // Smooth scrolling for ALL anchor links
  function addSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const href = this.getAttribute("href");

        if (href === "#") return; // Skip empty anchors

        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
          const navbarHeight =
            document.getElementById("navbar")?.offsetHeight || 70;
          const offsetTop = targetSection.offsetTop - navbarHeight;

          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });

          // Close mobile menu if open
          if (navMenu && navToggle) {
            navToggle.classList.remove("active");
            navMenu.classList.remove("active");
          }
        }
      });
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");

  if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const name = formData.get("name")?.trim();
      const email = formData.get("email")?.trim();
      const subject = formData.get("subject")?.trim();
      const message = formData.get("message")?.trim();

      // Simple validation
      if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Get submit button
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;

      submitButton.textContent = "Sending...";
      submitButton.disabled = true;

      // Simulate API call delay
      setTimeout(() => {
        // Hide form and show success message
        contactForm.classList.add("hidden");
        formSuccess.classList.remove("hidden");

        // Reset form after showing success message
        setTimeout(() => {
          contactForm.reset();
          contactForm.classList.remove("hidden");
          formSuccess.classList.add("hidden");
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 4000);
      }, 1000);
    });
  }

  // Enhanced hover effects for project cards
  function addProjectCardHoverEffects() {
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach((card) => {
      card.addEventListener("mouseenter", function () {
        this.style.transition = "all 0.3s ease";
        this.style.transform = "translateY(-10px) scale(1.02)";
        this.style.boxShadow = "0 20px 40px rgba(50, 184, 198, 0.15)";
      });

      card.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0) scale(1)";
        this.style.boxShadow = "";
      });
    });
  }

  // Tech stack item enhanced hover effects
  function addTechStackHoverEffects() {
    const techItems = document.querySelectorAll(".tech-item");

    techItems.forEach((item) => {
      item.addEventListener("mouseenter", function () {
        this.style.transition = "all 0.2s ease";
        this.style.transform = "scale(1.1) translateY(-5px)";
        this.style.boxShadow = "0 8px 20px rgba(50, 184, 198, 0.2)";
      });

      item.addEventListener("mouseleave", function () {
        this.style.transform = "scale(1) translateY(0)";
        this.style.boxShadow = "";
      });
    });
  }

  // Enhanced button hover effects
  function addButtonHoverEffects() {
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach((button) => {
      button.addEventListener("mouseenter", function () {
        this.style.transition = "all 0.2s ease";
        this.style.transform = "translateY(-2px)";
      });

      button.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
      });
    });
  }

  // Social links enhanced effects
  function addSocialLinksEffects() {
    const socialLinks = document.querySelectorAll(".social-link");

    socialLinks.forEach((link) => {
      link.addEventListener("mouseenter", function () {
        this.style.transition = "all 0.2s ease";
        this.style.transform = "translateY(-3px) scale(1.05)";
        this.style.boxShadow = "0 8px 20px rgba(50, 184, 198, 0.3)";
      });

      link.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0) scale(1)";
        this.style.boxShadow = "";
      });
    });
  }

  // Navbar background opacity on scroll
  function updateNavbarOnScroll() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    const scrolled = window.scrollY > 50;

    if (scrolled) {
      navbar.style.background = "rgba(38, 40, 40, 0.98)";
      navbar.style.backdropFilter = "blur(20px)";
    } else {
      navbar.style.background = "rgba(38, 40, 40, 0.95)";
      navbar.style.backdropFilter = "blur(10px)";
    }
  }

  // Scroll animations with Intersection Observer
  function setupScrollAnimations() {
    if ("IntersectionObserver" in window) {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            entry.target.classList.add("animate-on-scroll");
          }
        });
      }, observerOptions);

      // Observe elements for animation
      const elementsToAnimate = document.querySelectorAll(
        ".tech-category, .project-card, .highlight, .about-text, .contact-info, .contact-form-container"
      );

      elementsToAnimate.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(el);
      });
    }
  }

  // Typewriter effect for hero title
  function typewriterEffect() {
    const heroTitle = document.querySelector(".hero-title");
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    heroTitle.style.opacity = "1";

    let i = 0;
    const typeSpeed = 80;

    function type() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(type, typeSpeed);
      }
    }

    setTimeout(type, 500);
  }

  // Handle scroll events
  function handleScroll() {
    updateActiveNavLink();
    updateNavbarOnScroll();
  }

  // Initialize all functionality
  function init() {
    addSmoothScrolling();
    addProjectCardHoverEffects();
    addTechStackHoverEffects();
    addButtonHoverEffects();
    addSocialLinksEffects();
    setupScrollAnimations();
    typewriterEffect();

    // Initial scroll check
    handleScroll();
  }

  // Event listeners
  window.addEventListener("scroll", handleScroll);

  window.addEventListener("resize", () => {
    // Close mobile menu on resize
    if (window.innerWidth > 768 && navToggle && navMenu) {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });

  // Page load fade-in effect
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease-in-out";

  window.addEventListener("load", () => {
    document.body.style.opacity = "1";
  });

  // Button ripple effect
  const allButtons = document.querySelectorAll(".btn");
  allButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (this.getAttribute("href") !== "#") return; // Skip for real links

      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 1;
            `;

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add ripple animation keyframes
  if (!document.querySelector("#ripple-styles")) {
    const style = document.createElement("style");
    style.id = "ripple-styles";
    style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Initialize everything
  init();

  // Ensure images load properly
  const projectImages = document.querySelectorAll(".project-image img");
  projectImages.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });

    img.addEventListener("error", function () {
      this.style.opacity = "1";
      console.log("Image failed to load:", this.src);
    });

    img.style.opacity = "0";
    img.style.transition = "opacity 0.3s ease-in-out";

    // If image is already loaded
    if (img.complete) {
      img.style.opacity = "1";
    }
  });
});
