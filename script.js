// Toggle mobile menu
function toggleMenu() {
    const nav = document.getElementById("navbar");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Scroll to services
function scrollToContent() {
    document.getElementById("home-content").scrollIntoView({ behavior: "smooth" });
}

// Card alerts
function showCardAlert(service) {
    alert("You clicked on: " + service);
}

// Testimonial slider
const testimonials = [
    '"This website is amazing!" - John',
    '"Beautiful design and very interactive." - Sarah',
    '"I love the animations!" - Mark'
];

let currentIndex = 0;

function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    document.getElementById("testimonial-text").textContent = testimonials[currentIndex];
}

// Contact form
function submitForm(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const response = document.getElementById("formResponse");

    response.textContent = `Thank you, ${name}! Your message has been sent.`;
    response.classList.remove("hidden");
}
