javascript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    menuToggle.addEventListener('click', function() {
        navbar.classList.toggle('active');
        menuToggle.innerHTML = navbar.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.navbar ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        testimonials[index].classList.add('active');
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
    
    // Change testimonial every 5 seconds
    setInterval(nextTestimonial, 5000);
    
    // Page transitions
    const transitionOverlay = document.querySelector('.transition-overlay');
    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="mailto"]):not([href^="tel"])');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href && this.href.includes(window.location.hostname) && 
                !this.href.includes('javascript') && this.href !== window.location.href) {
                e.preventDefault();
                const destination = this.href;
                
                transitionOverlay.style.opacity = '1';
                transitionOverlay.style.pointerEvents = 'auto';
                
                setTimeout(() => {
                    window.location.href = destination;
                }, 500);
            }
        });
    });
    
    // Show content with animation when page loads
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
        
        // Hide transition overlay after page loads
        setTimeout(() => {
            transitionOverlay.style.opacity = '0';
            transitionOverlay.style.pointerEvents = 'none';
        }, 500);
    });
    
    // Set initial body opacity to 0 for fade-in effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
});