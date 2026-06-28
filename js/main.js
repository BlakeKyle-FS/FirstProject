// simple handler for submission
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Your message has been sent!");
  });

function smoothScroll() {
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const navHash = document.querySelector(link.hash);
      navHash.scrollIntoView({ behavior: "smooth" });
    });
  });
}

smoothScroll();
