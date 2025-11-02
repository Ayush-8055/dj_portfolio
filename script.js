function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// WhatsApp Contact Form
document.getElementById("whatsappForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const phoneNumber = "919170965933";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    `Hi, I'm ${name} (${email}) — ${message}`
  )}`;
  window.open(url, "_blank");
});

// Navbar Mobile Toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navLinks.classList.toggle("open");
});
// Animated section fade-in (for elements with .fade-in)
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  faders.forEach(fade => {
    const rect = fade.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      fade.classList.add('visible');
    }
  });
});
window.dispatchEvent(new Event('scroll'));

// Highlight nav link when scrolling
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 76;
    if (window.pageYOffset >= sectionTop) current = section.getAttribute("id");
  });
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});
