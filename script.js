// ========== HERO SECTION ENHANCEMENTS ==========
const heroSection = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

// Parallax effect on scroll for hero background
window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        const dribbles = document.querySelectorAll('.dribble-animation');
        
        dribbles.forEach((dribble, index) => {
            const movement = (scrolled * 0.5) / (index + 1);
            dribble.style.transform = `translateY(${movement}px)`;
        });
    }
});
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========== PORTFOLIO FILTER ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || filterValue === category) {
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                card.style.animation = 'cardSlideIn 0.6s ease-out';
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========== CONTACT SECTION REMOVED - FORM REPLACED WITH INFO ==========

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 20px 30px;
        background: ${type === 'success' ? 'rgba(0, 208, 132, 0.2)' : 'rgba(255, 107, 53, 0.2)'};
        border: 1px solid ${type === 'success' ? '#00D084' : '#FF6B35'};
        color: ${type === 'success' ? '#00D084' : '#FF6B35'};
        border-radius: 10px;
        z-index: 9999;
        animation: slideInDown 0.5s ease-out;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutUp 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections - start with visible
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '1';
    observer.observe(section);
});

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(255, 107, 53, 0.2)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ========== SMOOTH SCROLL BEHAVIOR FOR NAVIGATION ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== ANIMATED COUNTERS FOR STATS ==========
const countupElements = document.querySelectorAll('.stat-number');

const startCountup = () => {
    countupElements.forEach(element => {
        if (element.dataset.animated) return;
        
        const target = parseInt(element.textContent);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16);
        let current = 0;
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (element.textContent.includes('+') ? '+' : element.textContent.includes('%') ? '%' : '');
                element.dataset.animated = true;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : element.textContent.includes('%') ? '%' : '');
            }
        }, 16);
    });
};

// Trigger animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animationStarted) {
            entry.target.dataset.animationStarted = true;
            startCountup();
            statsObserver.unobserve(entry.target);
        }
    });
});

const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========== INTERACTIVE BALL ANIMATION ==========
const animatedBall = document.getElementById('animatedBall');

if (animatedBall) {
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const distX = (x - centerX) / 50;
        const distY = (y - centerY) / 49;
        
        animatedBall.style.transform = `translate(${distX}px, ${distY}px)`;
    });
}

// ========== PARTICLE EFFECT ON CLICK ==========
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        createParticles(e.clientX, e.clientY);
    }
});

function createParticles(x, y) {
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            pointer-events: none;
            width: 10px;
            height: 10px;
            background: #FF6B35;
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            z-index: 9999;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 6;
        const velocity = 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let px = x, py = y;
        let opacity = 1;
        
        const animate = () => {
            px += vx;
            py += vy;
            opacity -= 0.02;
            
            particle.style.left = px + 'px';
            particle.style.top = py + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// ========== KEYBOARD NAVIGATION ==========
const sections = ['home', 'about', 'portfolio', 'skills', 'achievements', 'contact'];
let currentSectionIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        currentSectionIndex = (currentSectionIndex + 1) % sections.length;
        document.getElementById(sections[currentSectionIndex]).scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp') {
        currentSectionIndex = (currentSectionIndex - 1 + sections.length) % sections.length;
        document.getElementById(sections[currentSectionIndex]).scrollIntoView({ behavior: 'smooth' });
    }
});

// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ========== PERFORMANCE OPTIMIZATION - LAZY LOADING ==========
if ('IntersectionObserver' in window) {
    const lazyElements = document.querySelectorAll('.portfolio-card, .skill-card, .timeline-item');
    
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                lazyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    lazyElements.forEach(element => {
        element.style.opacity = '0';
        lazyObserver.observe(element);
    });
}

// ========== RESPONSIVE BALL ANIMATION ==========
function setupBallAnimation() {
    const ball = document.querySelector('.animated-ball');
    if (!ball) return;
    
    if (window.innerWidth <= 768) {
        ball.style.width = '100px';
        ball.style.height = '100px';
    }
}

window.addEventListener('resize', setupBallAnimation);
setupBallAnimation();

// ========== ENHANCE HAMBURGER ANIMATION ==========
hamburger.addEventListener('click', function() {
    this.classList.toggle('active');
    
    const spans = this.querySelectorAll('span');
    if (this.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(8px, -8px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ========== ADD KEYBOARD SHORTCUTS INFO ==========
console.log('%c🏀 Elite Basketball Portfolio 🏀', 'color: #FF6B35; font-size: 20px; font-weight: bold;');
console.log('%cKeyboard Shortcuts:', 'color: #F7931E; font-size: 14px; font-weight: bold;');
console.log('%c↓ Arrow Down: Next Section\n↑ Arrow Up: Previous Section', 'color: #004E89; font-size: 12px;');
console.log('%cDesigned with passion for basketball excellence', 'color: #00D084; font-size: 12px; font-style: italic;');

// ========== DYNAMIC YEAR IN FOOTER ==========
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.textContent = `© ${year} Elite Basketball. All rights reserved. | Designed with passion for the game.`;
}

// ========== SCROLL TO TOP BUTTON ==========
const createScrollToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #FF6B35, #F7931E);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        font-weight: bold;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 5px 20px rgba(255, 107, 53, 0.4);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
};

createScrollToTopButton();

// ========== INIT ANIMATIONS ==========
window.addEventListener('DOMContentLoaded', () => {
    // Stagger animation for nav items
    const navItems = document.querySelectorAll('.nav-menu li');
    navItems.forEach((item, index) => {
        item.style.animation = `slideDown 0.5s ease-out ${0.1 * (index + 1)}s both`;
    });
});

// ========== ADD CSS FOR ANIMATIONS ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .hamburger.active span {
        background: #FF6B35;
    }
`;
document.head.appendChild(style);
