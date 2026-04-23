const newsletterForm = document.getElementById("newsletter-form");
const formMessage = document.getElementById("form-message");
const revealItems = document.querySelectorAll(".reveal");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = newsletterForm.querySelector('input[name="email"]');
  const emailValue = emailInput.value.trim();

  if (!emailValue) {
    formMessage.textContent = "Please enter your email address.";
    return;
  }

  formMessage.textContent = "You're on the list. More Adulting advice is coming soon.";
  newsletterForm.reset();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));
