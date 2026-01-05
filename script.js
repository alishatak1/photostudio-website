

// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const date = document.getElementById('date').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (!name || !email || !date || !service) {
        alert('Please fill in all required fields.');
        return;
    }

    // In a real application, you would send this data to a server
    alert(`Thank you for your booking request, ${name}! We'll contact you soon at ${email}.`);

    // Reset form
    this.reset();
});

// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});
