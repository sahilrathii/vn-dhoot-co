document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Current Year in Footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Interactive Service Category Filter (services.html)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-detail-card");

  if (filterButtons.length > 0 && serviceCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const selectedCategory = btn.getAttribute("data-filter");

        serviceCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 4. Interactive FAQ Accordion (services.html)
  const faqQuestions = document.querySelectorAll(".faq-question");

  if (faqQuestions.length > 0) {
    faqQuestions.forEach((questionBtn) => {
      questionBtn.addEventListener("click", () => {
        const faqItem = questionBtn.closest(".faq-item");
        const isAlreadyOpen = faqItem.classList.contains("open");

        document.querySelectorAll(".faq-item").forEach((item) => {
          item.classList.remove("open");
          const btn = item.querySelector(".faq-question");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });

        if (!isAlreadyOpen) {
          faqItem.classList.add("open");
          questionBtn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // 5. Pre-fill Selected Service from URL Query Parameter (contact.html)
  const serviceSelect = document.getElementById("service");
  if (serviceSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedService = urlParams.get("service");
    if (preselectedService) {
      Array.from(serviceSelect.options).forEach((option) => {
        if (option.value.toLowerCase() === preselectedService.toLowerCase()) {
          serviceSelect.value = option.value;
        }
      });
    }
  }

  // 6. Contact Form Validation & Live Gmail Submission via FormSubmit (contact.html)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const digitsOnly = phone.replace(/\D/g, "");

      if (!fullName || !email || !phone || !service || !message) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please fill in all required fields before submitting.";
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      if (digitsOnly.length < 10) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter a valid 10-digit phone number.";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Inquiry...";
      formFeedback.className = "form-feedback";
      formFeedback.textContent = "";

      try {
        const response = await fetch("https://formsubmit.co/ajax/govinda.dhoot@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New Website Inquiry (${service}) - VN DHOOT & CO`,
            _template: "table",
            Name: fullName,
            Email: email,
            Phone: phone,
            Service_Required: service,
            Message: message,
          }),
        });

        const result = await response.json();

        if (response.ok && (result.success === "true" || result.success === true)) {
          formFeedback.className = "form-feedback success";
          formFeedback.textContent = `Thank you, ${fullName}! Your inquiry regarding "${service}" has been sent to VN DHOOT & CO. We will get back to you shortly.`;
          contactForm.reset();
        } else {
          throw new Error("Submission failed");
        }
      } catch (error) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent =
          "Could not send right now. Please call +91 99226 23121 or email govinda.dhoot@gmail.com directly.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Inquiry";
      }
    });
  }
});
