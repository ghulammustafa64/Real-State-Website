document.addEventListener('DOMContentLoaded', () => {
    
    const header = document.getElementById('site-header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    mobileToggle.addEventListener('click', () => {
        mobileOverlay.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = mobileOverlay.classList.contains('active') ? 'rotate(45deg) translate(5px, 6px)' : 'none';
        spans[1].style.opacity = mobileOverlay.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = mobileOverlay.classList.contains('active') ? 'rotate(-45deg) translate(6px, -8px)' : 'none';
    });

    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileOverlay.classList.remove('active');
            mobileToggle.querySelectorAll('span').forEach(s => s.style.transform = 'none');
            mobileToggle.querySelectorAll('span')[1].style.opacity = '1';
        });
    });

    const track = document.getElementById('testimonial-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('next-test');
    const prevBtn = document.getElementById('prev-test');
    let currentIndex = 0;

    const updateSlider = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    });

    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    }, 6000);

    const contactForm = document.getElementById('agent-contact-form');
    const feedback = document.getElementById('form-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;

        if (name.length < 3 || !email.includes('@')) {
            feedback.textContent = 'Please provide valid information.';
            feedback.style.color = 'red';
            return;
        }

        feedback.textContent = 'Inquiry sent successfully! I will contact you shortly.';
        feedback.style.color = '#c5a059';
        contactForm.reset();
    });

    const newsletter = document.getElementById('newsletter-form');
    newsletter.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to our luxury property updates.');
        newsletter.reset();
    });

    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    const propCards = document.querySelectorAll('.property-card');
    propCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            const price = card.querySelector('.property-price').innerText;
            alert(`Opening details for: ${title} - ${price}`);
        });
    });
});