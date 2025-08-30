
document.addEventListener('DOMContentLoaded', function() {

    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initNewsletterForm();
    initContactForm();
    initScrollToTop();
});


function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = 'none';
        }
    });
    

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
    
        document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                navLinks.style.display = 'none';
            }
        });
    });
}


function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}


function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}


function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const messageDiv = document.getElementById('newsletter-message');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
       
        messageDiv.textContent = '';
        messageDiv.style.color = '';
        
       
        const email = emailInput.value.trim();
        if (!isValidEmail(email)) {
            showMessage(messageDiv, 'Please enter a valid email address.', 'error');
            return;
        }
        
     
        showMessage(messageDiv, 'Subscribing...', 'info');
        
        setTimeout(() => {
            showMessage(messageDiv, 'Thank you for subscribing to our newsletter!', 'success');
            newsletterForm.reset();
        }, 1500);
    });
}


function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const contactMessage = document.getElementById('contact-message');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        resetErrors();
        contactMessage.textContent = '';
        contactMessage.style.color = '';
        
        let isValid = true;
        
        const name = nameInput.value.trim();
        if (name === '') {
            showError(nameError, 'Please enter your name.');
            isValid = false;
        }
        
        const email = emailInput.value.trim();
        if (email === '') {
            showError(emailError, 'Please enter your email address.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address.');
            isValid = false;
        }
        
        const message = messageInput.value.trim();
        if (message === '') {
            showError(messageError, 'Please enter your message.');
            isValid = false;
        } else if (message.length < 10) {
            showError(messageError, 'Message must be at least 10 characters long.');
            isValid = false;
        }
        
        if (!isValid) return;
        
        showMessage(contactMessage, 'Sending your message...', 'info');
        
        setTimeout(() => {
            showSuccessModal();
            contactForm.reset();
            contactMessage.textContent = '';
        }, 1500);
    });
    
    nameInput.addEventListener('blur', function() {
        const name = this.value.trim();
        if (name === '') {
            showError(nameError, 'Please enter your name.');
        } else {
            clearError(nameError);
        }
    });
    
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (email === '') {
            showError(emailError, 'Please enter your email address.');
        } else if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address.');
        } else {
            clearError(emailError);
        }
    });
    
    messageInput.addEventListener('blur', function() {
        const message = this.value.trim();
        if (message === '') {
            showError(messageError, 'Please enter your message.');
        } else if (message.length < 10) {
            showError(messageError, 'Message must be at least 10 characters long.');
        } else {
            clearError(messageError);
        }
    });
    
    function resetErrors() {
        clearError(nameError);
        clearError(emailError);
        clearError(messageError);
    }
    
    function showError(element, message) {
        element.textContent = message;
        element.style.color = 'var(--error-color)';
    }
    
    function clearError(element) {
        element.textContent = '';
    }
}

function initScrollToTop() {
    const scrollButton = document.getElementById('scrollToTop');
    
    if (!scrollButton) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    });
    
   
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
document.getElementById("year").innerHTML=new Date().getFullYear();

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalBtn = document.querySelector('.modal-btn');
    
    modal.classList.add('show');
    
    
    const closeModalHandler = function() {
        modal.classList.remove('show');
    };
    
    closeModal.addEventListener('click', closeModalHandler);
    modalBtn.addEventListener('click', closeModalHandler);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalHandler();
        }
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.style.color = type === 'error' ? 'var(--error-color)' : 
                          type === 'success' ? 'var(--success-color)' : 
                          'var(--primary-color)';
}

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});