document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        const isVisible = navLinks.style.display === 'flex';
        navLinks.style.display = isVisible ? 'none' : 'flex';
        hamburger.innerHTML = isVisible ? 
            '<i class="fas fa-bars"></i>' : 
            '<i class="fas fa-times"></i>';
        
        if (!isVisible) {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '30px';
            navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            navLinks.style.gap = '20px';
            navLinks.style.zIndex = '1000';
            navLinks.style.alignItems = 'center';
        }
    });
    
    // Booking dates setup
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);
        
        // Format to YYYY-MM-DD
        const todayStr = today.toISOString().split('T')[0];
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        const nextWeekStr = nextWeek.toISOString().split('T')[0];
        
        // Set min dates
        checkinInput.min = todayStr;
        checkoutInput.min = tomorrowStr;
        
        // Set default values
        checkinInput.value = tomorrowStr;
        checkoutInput.value = nextWeekStr;
        
        // Update checkout min when checkin changes
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const nextDay = new Date(checkinDate);
            nextDay.setDate(nextDay.getDate() + 1);
            checkoutInput.min = nextDay.toISOString().split('T')[0];
            
            // If checkout is before new min, update it
            if (new Date(checkoutInput.value) < nextDay) {
                checkoutInput.value = nextDay.toISOString().split('T')[0];
            }
        });
    }
    
    // Booking form submission
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const checkin = checkinInput.value;
            const checkout = checkoutInput.value;
            const guests = this.querySelector('select:nth-child(3)').value;
            const roomType = this.querySelector('select:nth-child(4)').value;
            
            if (!checkin || !checkout || !guests || !roomType || roomType === 'All Room Types') {
                alert('Please fill in all required fields');
                return;
            }
            
            // Format dates for display
            const checkinDate = new Date(checkin);
            const checkoutDate = new Date(checkout);
            
            const formattedCheckin = checkinDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            const formattedCheckout = checkoutDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Calculate nights
            const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
            
            alert(`Checking availability for ${roomType}\n\nCheck-in: ${formattedCheckin}\nCheck-out: ${formattedCheckout}\nNights: ${nights}\nGuests: ${guests}\n\nSearching available rooms...`);
            
            // In a real application, this would redirect to availability page
            setTimeout(() => {
                alert('Rooms available! Redirecting to booking details...');
                // window.location.href = 'booking-details.html';
            }, 1500);
        });
    }
    
    // Room booking buttons
    const roomButtons = document.querySelectorAll('.btn-book-room');
    roomButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const roomName = this.closest('.room-info').querySelector('h3').textContent;
            const roomPrice = this.closest('.room-info').querySelector('.price').textContent;
            
            alert(`Booking ${roomName} from ${roomPrice}/night\n\nRedirecting to booking form...`);
            
            // Scroll to booking widget
            document.querySelector('#booking').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Spa booking button
    const spaButton = document.querySelector('a[href="#spa-booking"]');
    if (spaButton) {
        spaButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Spa treatment booking\n\nOur spa team will contact you to schedule your treatments.');
        });
    }
    
    // Call to book button
    const callButton = document.querySelector('.btn-secondary[href^="tel:"]');
    if (callButton) {
        callButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Calling Azure Heights Resort at (555) 123-4567');
        });
    }
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (window.innerWidth <= 992) {
                    navLinks.style.display = 'none';
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            
            if (email) {
                alert('Thank you for subscribing to Azure Heights Resort newsletter!\n\nYou will receive exclusive offers and updates.');
                this.reset();
            }
        });
    }
    
    // Testimonial card hover effects
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'var(--shadow)';
        });
    });
    
    // Restaurant card animations
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    restaurantCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.restaurant-img');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.restaurant-img');
            icon.style.transform = 'scale(1) rotate(0)';
        });
    });
    
    // Update navbar on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.backgroundPosition = `center ${rate}px`;
        }
    });
    
    // Initialize date inputs if they exist
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.id.includes('check')) {
            const today = new Date().toISOString().split('T')[0];
            input.min = today;
        }
    });
});
