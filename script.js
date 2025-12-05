/* ===========================
   HAMBURGER MENU - NAVEGACIÓN MÓVIL
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navbarMenu = document.querySelector('.navbar-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navbarMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Cerrar menú cuando se haga clic fuera
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.navbar-container')) {
                navbarMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});

/* ===========================
   EFECTOS DE SCROLL
   =========================== */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 25px rgba(0, 255, 136, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

/* ===========================
   OBSERVER PARA ANIMACIONES EN SCROLL
   =========================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animar tarjetas de habilidades y experiencia
document.querySelectorAll('.skill-card, .experience-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

/* ===========================
   SMOOTH SCROLL ENHANCEMENT
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ===========================
   EFECTO HOVER EN BOTONES CON RIPPLE
   =========================== */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Opcional: agregar efecto ripple más sofisticado si se desea
    });
});

/* ===========================
   CONTADOR DE HABILIDADES
   =========================== */
function countUpAnimation(element, target, duration = 1000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/* ===========================
   VALIDACIÓN DE EMAILS
   =========================== */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/* ===========================
   LOG DE INFORMACIÓN
   =========================== */
console.log('%c¡Bienvenido al portafolio de Beatriz Coaquira!', 
    'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%cDesarrolla con Frontend & Backend expertise | Beatriz Coaquira', 
    'color: #b0b0b0; font-size: 12px;');

/* ===========================
   GESTIÓN DE ESTADO ACTIVO EN NAVBAR
   =========================== */
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.borderBottomColor = 'transparent';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.borderBottomColor = 'var(--primary-color)';
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-color)';
        }
    });
});

/* ===========================
   ACCESSIBILITY - FOCUS VISIBLE
   =========================== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('using-keyboard');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('using-keyboard');
});

/* ===========================
   PERFORMANCE - LAZY LOADING
   =========================== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.hasAttribute('data-src')) {
                    img.src = img.getAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
