// Smooth scrolling for navigation

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

// Contact form validation & message

const form = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  formMessage.textContent = "✅ Thank you! Your message has been sent.";

  formMessage.style.color = "green";

  form.reset();

});