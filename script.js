// Initialize AOS
AOS.init();

// Floating Green Orbs Animation for Home Page
if (document.getElementById('orb-canvas')) {
    const canvas = document.getElementById('orb-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let orbs = [];
    for (let i = 0; i < 50; i++) {
        orbs.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1,
            radius: Math.random() * 5 + 2,
            opacity: Math.random() * 0.5 + 0.5
        });
    }

    function animateOrbs() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        orbs.forEach(orb => {
            orb.x += orb.vx;
            orb.y += orb.vy;
            if (orb.x < 0 || orb.x > canvas.width) orb.vx *= -1;
            if (orb.y < 0 || orb.y > canvas.height) orb.vy *= -1;
            ctx.beginPath();
            ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 255, 0, ${orb.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animateOrbs);
    }
    animateOrbs();
}

// Contact Form Validation
if (document.getElementById('contact-form')) {
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        if (name && email && message) {
            alert('Message sent successfully!');
            // In a real app, send to server here
        } else {
            alert('Please fill all fields.');
        }
    });
}