// ===== SMOOTH SCROLLING & NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const boxes = document.querySelectorAll('.box');
        
        boxes.forEach(box => {
            const text = box.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                box.style.display = '';
                box.style.animation = 'slideInUp 0.3s ease';
            } else {
                box.style.display = 'none';
            }
        });
    });
}

// ===== EXPLORE BUTTONS =====
document.querySelectorAll('.explore-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const destination = this.closest('.box').querySelector('h3').textContent;
        const destinationInput = document.getElementById('destination');
        if (destinationInput) {
            destinationInput.value = destination;
            document.getElementById('reservation-form').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== FORM VALIDATION & SUBMISSION =====
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const destination = document.getElementById('destination').value.trim();
        const date = document.getElementById('date').value;
        
        // Validation
        if (!fullName || !email || !destination || !date) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Check if date is in the future
        const selectedDate = new Date(date);
        if (selectedDate < new Date()) {
            showMessage('Please select a future date', 'error');
            return;
        }
        
        // Show success message
        showMessage('Reservation submitted successfully! We\'ll contact you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // Optional: Log the data (in real app, send to server)
        console.log({
            fullName,
            email,
            destination,
            date
        });
    });
}

// ===== HELPER FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(message, type) {
    const successMessage = document.getElementById('successMessage');
    if (!successMessage) return;
    
    successMessage.textContent = (type === 'success' ? '✓ ' : '✗ ') + message;
    successMessage.style.backgroundColor = type === 'success' ? '#27ae60' : '#e74c3c';
    successMessage.style.display = 'block';
    
    // Hide after 4 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 4000);
}

// ===== ADD SCROLL ANIMATION =====
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const parallaxElement = document.querySelector('.fiximg img');
    
    if (parallaxElement) {
        parallaxElement.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});

// ===== ANIMATE ELEMENTS ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all boxes and features
document.querySelectorAll('.box, .feature').forEach(element => {
    observer.observe(element);
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('TravelZone website loaded successfully!');
});
