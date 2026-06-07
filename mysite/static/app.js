
// --- Animaciones de Scroll (MANTENIDO COMO LO PEDISTE, CON RE-ANIMACIÓN) ---
const animatedElements = document.querySelectorAll('.animate-fade, .animate-slide, .animate-up');

if (animatedElements.length > 0) {
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. Añadimos la clase para detonar la animación CSS
                entry.target.classList.add('animate-visible');

                // 2. FUNDAMENTAL: Desconectamos el observador de este elemento
                // Esto garantiza que la animación ocurra una sola vez y libera memoria.
                observer.unobserve(entry.target);
            }
            // 3. Se elimina la cláusula 'else' que removía la clase 'animate-visible'
        });
    }, appearOptions);

    animatedElements.forEach(element => {
        appearOnScroll.observe(element);
    });
}
// --- FIN DE LA SECCIÓN DE ANIMACIÓN ---


// --- Formspree feedback ---
const form = document.getElementById('leadForm');
const msg = document.getElementById('formMsg');
if (form && msg) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msg.className = 'msg'; // Reset
        msg.textContent = ''; // Clear
        const data = new FormData(form);
        try {
            const res = await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
            if (res.ok) {
                msg.textContent = '¡Gracias! Tu mensaje fue enviado.';
                msg.className = 'msg success visible';
                form.reset();
                setTimeout(() => { // Auto-hide
                    msg.classList.add('fade-out');
                    setTimeout(() => {
                        msg.classList.remove('visible', 'fade-out', 'success');
                        msg.textContent = '';
                    }, 500); // Animation duration
                }, 3000); // Delay before hiding (3s)
            } else {
                msg.textContent = 'Hubo un error. Intenta de nuevo.';
                msg.className = 'msg error visible';
            }
        } catch (err) {
            msg.textContent = 'Error de conexión.';
            msg.className = 'msg error visible';
        }
    });
}


// --- Menú Hamburguesa Optimizado (Estilo Boutique) ---
const hamburgerMenu = document.getElementById('hamburgerMenu');
const nav = document.querySelector('.nav');
const header = document.querySelector('.header'); // <--- Seleccionamos el header

if (hamburgerMenu && nav && header) {
    hamburgerMenu.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        hamburgerMenu.classList.toggle('active');
        header.classList.toggle('menu-open'); // <--- "Apagamos" el header
    });

    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth <= 1024) {
                nav.classList.remove('nav-active');
                hamburgerMenu.classList.remove('active');
                header.classList.remove('menu-open'); // <--- "Encendemos" el header
            }
        });
    });
}

// --- Inicialización de Vanilla Tilt ---
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), { max: 10, speed: 400, glare: true, "max-glare": 0.2 });
} else {
    console.log("VanillaTilt no está cargado (esto es normal en subpáginas).");
}



// =========================================================
// --- CONTROL DE SCROLL GLOBAL (Botón Arriba y Header Reveal) ---
// =========================================================
const pageWrapper = document.querySelector('.page-wrapper');
const scrollToTopBtn = document.getElementById("scrollToTopBtn");
const headerElement = document.querySelector('.header');

function handleScrollEvents(target) {
    // Calculamos cuánto ha bajado el usuario
    let scrollTop = target === document.documentElement ? window.scrollY : target.scrollTop;

    // 1. Mostrar/Ocultar Botón de Volver Arriba
    if (scrollToTopBtn) {
        if (scrollTop > 200) {
            scrollToTopBtn.classList.add("show");
        } else {
            scrollToTopBtn.classList.remove("show");
        }
    }

    // 2. Efecto Boutique: Mostrar Logo del Header
    if (headerElement) {
        if (scrollTop > 150) { // Al bajar 150px, aparece mágicamente
            headerElement.classList.add("scrolled");
        } else { // Si vuelve arriba, se esconde
            headerElement.classList.remove("scrolled");
        }
    }
}

// Escuchamos el evento de scroll en la ventana principal
window.addEventListener('scroll', () => handleScrollEvents(document.documentElement));

// Por redundancia de seguridad, escuchamos también en el wrapper
if (pageWrapper) {
    pageWrapper.addEventListener('scroll', (e) => handleScrollEvents(e.target));
}

// Acción de click para el botón volver arriba
if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if(pageWrapper) pageWrapper.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- INICIALIZACIÓN DE SWIPER (PROYECTOS) ---
if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.project-slider', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            },
        }
    });
} else {
    console.log("Swiper.js no está cargado (esto es normal en subpáginas).");
}


/* ================================================================== */
/* --- LÓGICA DE CARGA PRINCIPAL (DOMCONTENTLOADED) --- */
/* ================================================================== */
document.addEventListener('DOMContentLoaded', () => {

    const animationDuration = 300;

    /* --- Lógica de "Slide In" --- */
    const mainElement = document.querySelector('.page-wrapper');
    const transitionInType = sessionStorage.getItem('pageTransitionIn');
    let transitionClass = '';

    if (mainElement && transitionInType) {
        if (transitionInType === 'from-left') {
            transitionClass = 'page-slide-in-left';
        } else if (transitionInType === 'from-right') {
            transitionClass = 'page-slide-in-right';
        }

        if (transitionClass) {
            mainElement.classList.add('page-is-transitioning', transitionClass);
            sessionStorage.removeItem('pageTransitionIn');
            setTimeout(() => {
                mainElement.classList.remove('page-is-transitioning', transitionClass);
            }, animationDuration);
        }
    }
    /* --- FIN: Lógica de "Slide In" --- */


    // --- 1. Lógica de Modales ---
    const modalTriggers = document.querySelectorAll('.project-card[data-target]');
    const allProjectModals = [];
    let currentModalIndex = -1;

    modalTriggers.forEach(trigger => {
        const modal = document.querySelector(trigger.getAttribute('data-target'));
        if (modal) {
            allProjectModals.push(modal);
        }
    });

    function openModal(index) {
        allProjectModals.forEach(m => m.classList.remove('active'));
        if (allProjectModals[index]) {
            allProjectModals[index].classList.add('active');
            currentModalIndex = index;
        }
    }

    function closeAllModals() {
        allProjectModals.forEach(m => {
            m.classList.remove('active');
            m.classList.remove('slide-in-from-right', 'slide-out-left', 'slide-in-from-left', 'slide-out-right');
        });
        currentModalIndex = -1;
    }

    modalTriggers.forEach((trigger, index) => {
        trigger.addEventListener('click', () => {
            openModal(index);
        });
    });

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeAllModals();
            }
        });
    });

    /* LÓGICA DE ANIMACIÓN DE MODALES */
    const slideDuration = 400; // 0.4s

    document.querySelectorAll('.modal-nav.next').forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentModalIndex < 0) return;

            const oldIndex = currentModalIndex;
            let nextIndex = oldIndex + 1;
            if (nextIndex >= allProjectModals.length) nextIndex = 0;

            const oldModal = allProjectModals[oldIndex];
            const newModal = allProjectModals[nextIndex];

            oldModal.classList.add('slide-out-left');
            newModal.classList.add('active', 'slide-in-from-right');

            currentModalIndex = nextIndex;

            setTimeout(() => {
                oldModal.classList.remove('active', 'slide-out-left');
                newModal.classList.remove('slide-in-from-right');
            }, slideDuration);
        });
    });

    document.querySelectorAll('.modal-nav.prev').forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentModalIndex < 0) return;

            const oldIndex = currentModalIndex;
            let prevIndex = oldIndex - 1;
            if (prevIndex < 0) prevIndex = allProjectModals.length - 1;

            const oldModal = allProjectModals[oldIndex];
            const newModal = allProjectModals[prevIndex];

            oldModal.classList.add('slide-out-right');
            newModal.classList.add('active', 'slide-in-from-left');

            currentModalIndex = prevIndex;

            setTimeout(() => {
                oldModal.classList.remove('active', 'slide-out-right');
                newModal.classList.remove('slide-in-from-left');
            }, slideDuration);
        });
    });

    /* Lógica de Transición de Página (Slide Out) */
    if (mainElement) { // Solo si mainElement existe
        const pageTransitionLinks = document.querySelectorAll('.subpage-nav a');

        pageTransitionLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.href;

                let slideOutClass = '';
                let slideInClass = '';

                if (link.querySelector('.bx-right-arrow-alt')) {
                    slideOutClass = 'page-slide-out-right';
                    slideInClass = 'from-left';
                } else if (link.querySelector('.bx-left-arrow-alt')) {
                    slideOutClass = 'page-slide-out-left';
                    slideInClass = 'from-right';
                }

                sessionStorage.setItem('pageTransitionIn', slideInClass);
                mainElement.classList.add(slideOutClass);

                setTimeout(() => {
                    window.location.href = href;
                }, animationDuration);
            });
        });
    }

    /* CIERRE DE MODAL CON TECLA ESCAPE */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
            if (currentModalIndex > -1) {
                closeAllModals();
            }
        }
    });
    // --- Fin Lógica de Modales ---


    // --- 2. Lógica de Modo Claro/Oscuro y Partículas ---
    const modeToggle = document.getElementById('modeToggle');
    const userPref = localStorage.getItem('theme');
    let currentTheme = 'dark'; // Default

    if (userPref === 'light') {
        document.body.classList.add('light-mode');
        currentTheme = 'light';
    }

    // --- Función de partículas MEJORADA ---
    function loadParticles(theme) {

        // --- ¡ARREGLO! No cargar partículas en pantallas móviles (< 768px) ---
        if (window.innerWidth < 768) {
            if (typeof tsParticles !== 'undefined') {
                const existingContainer = tsParticles.domItem(0);
                if (existingContainer) {
                    existingContainer.destroy(); // Destruye si ya existe
                }
            }
            return; // No hacer nada más
        }
        // --- FIN DEL ARREGLO ---

        let particleOpacity = (theme === 'light') ? 0.7 : 0.4;
        let particleColor = ["#FF4D00", "#005ce6"];

        if (typeof tsParticles !== 'undefined') {
            // Destruir instancia anterior si existe
            const existingContainer = tsParticles.domItem(0);
            if (existingContainer) {
                existingContainer.destroy();
            }
            // Cargar nueva instancia
            tsParticles.load("tsparticles", {
                fpsLimit: 60,
                interactivity: { events: { onHover: { enable: true, mode: "repulse" }, resize: true }, modes: { repulse: { distance: 80, duration: 0.4 } } },
                particles: {
                    color: { value: particleColor },
                    links: { enable: false },
                    move: { direction: "none", enable: true, outModes: { default: "out" }, random: true, speed: 1, straight: false },
                    number: { density: { enable: true, area: 800 }, value: 50 },
                    opacity: { value: particleOpacity, random: true },
                    shape: { type: "circle" },
                    size: { value: { min: 1, max: 3 }, random: true }
                },
                detectRetina: true,
            });
        } else {
            console.error("tsParticles no está cargado.");
        }
    }

    // Cargar partículas en la carga inicial
    loadParticles(currentTheme);

    // Evento del botón de modo
    if (modeToggle) {
        modeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.classList.toggle('light-mode');

            if (document.body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
                currentTheme = 'light';
            } else {
                localStorage.setItem('theme', 'dark');
                currentTheme = 'dark';
            }
            // Recargar partículas con el nuevo tema
            loadParticles(currentTheme);
        });
    }
    // --- Fin Lógica Modo Claro/Oscuro ---


});