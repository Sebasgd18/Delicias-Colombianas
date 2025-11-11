// Funcionalidad para la página de servicios
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // FAQ Accordion Functionality
    // ===================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Cerrar todos los otros items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle el item actual
            item.classList.toggle('active');
        });
    });

    // ===================================
    // Animaciones de entrada con Intersection Observer
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar cards de servicios
    const servicioCards = document.querySelectorAll('.servicio-card');
    servicioCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observar cards complementarios
    const complementarioCards = document.querySelectorAll('.complementario-card');
    complementarioCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observar pasos del proceso
    const procesoSteps = document.querySelectorAll('.proceso-step');
    procesoSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(step);
    });

    // Observar items de beneficios
    const beneficioItems = document.querySelectorAll('.beneficio-item');
    beneficioItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // ===================================
    // Smooth Scroll para enlaces internos
    // ===================================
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

    // ===================================
    // Contador animado para estadísticas
    // ===================================
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    };

    // Observar stats overlay
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statBoxes = entry.target.querySelectorAll('.stat-box h3');
                statBoxes.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    animateCounter(stat, number);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsOverlay = document.querySelector('.stats-overlay');
    if (statsOverlay) {
        statsObserver.observe(statsOverlay);
    }

    // ===================================
    // Efecto parallax suave en hero
    // ===================================
    const heroSection = document.querySelector('.hero-servicios');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroSection.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
        });
    }

    // ===================================
    // Validación y mejora de botones CTA
    // ===================================
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // ===================================
    // Animación de los iconos en hover
    // ===================================
    const servicioIcons = document.querySelectorAll('.servicio-icon');
    
    servicioIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const iconElement = this.querySelector('i');
            iconElement.style.transform = 'scale(1.2) rotate(10deg)';
            iconElement.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            const iconElement = this.querySelector('i');
            iconElement.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // ===================================
    // Destacar servicio al hacer scroll
    // ===================================
    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.borderColor = 'var(--color-primary)';
                setTimeout(() => {
                    entry.target.style.borderColor = 'transparent';
                }, 1000);
            }
        });
    }, { threshold: 0.8 });

    servicioCards.forEach(card => {
        highlightObserver.observe(card);
    });

    // ===================================
    // Añadir efecto de carga completada
    // ===================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Pequeña animación inicial
        const heroContent = document.querySelector('.hero-servicios .content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 100);
        }
    });

    // ===================================
    // Tooltip para información adicional
    // ===================================
    const infoIcons = document.querySelectorAll('[data-tooltip]');
    
    infoIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: var(--color-primary);
                color: var(--dark-color-divider);
                padding: 8px 12px;
                border-radius: 8px;
                font-size: 14px;
                z-index: 1000;
                pointer-events: none;
                white-space: nowrap;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;
            
            this._tooltip = tooltip;
        });
        
        icon.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });

    // ===================================
    // Logger para tracking de interacciones (opcional)
    // ===================================
    const trackInteraction = (eventName, details) => {
        // Aquí podrías integrar con Google Analytics u otra herramienta
        console.log(`Event: ${eventName}`, details);
    };

    // Track clicks en botones de servicio
    document.querySelectorAll('.servicio-card .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const serviceName = this.closest('.servicio-card').querySelector('h3').textContent;
            trackInteraction('service_button_click', { service: serviceName });
        });
    });

    // Track apertura de FAQs
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', function() {
            const question = this.querySelector('span').textContent;
            trackInteraction('faq_opened', { question: question });
        });
    });

    // ===================================
    // Mensaje de confirmación al hacer clic en teléfono
    // ===================================
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // En dispositivos de escritorio, mostrar confirmación
            if (window.innerWidth > 768) {
                const confirmCall = confirm('¿Deseas llamar a Delicias Colombianas al +57 305-366-51-62?');
                if (!confirmCall) {
                    e.preventDefault();
                }
            }
        });
    });

    console.log('✅ Servicios page loaded successfully!');
});