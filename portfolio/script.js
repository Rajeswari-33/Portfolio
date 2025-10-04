// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("header");
  nav.style.background = window.scrollY > 50 ? "rgba(0,0,0,0.9)" : "rgba(0,0,0,0.7)";
});

// Contact form submit alert
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you for contacting me! I will get back to you soon.");
  this.reset();
});

// Animate circular skill bars
const skillCircles = document.querySelectorAll('.skill-circle');
window.addEventListener('scroll', () => {
  skillCircles.forEach(circle => {
    const rect = circle.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50){
      const svgCircle = circle.querySelector('circle:nth-child(2)');
      const percent = parseInt(circle.querySelector('span').textContent);
      const offset = 377 - (377 * percent) / 100;
      svgCircle.style.strokeDashoffset = offset;
    }
  });
});
