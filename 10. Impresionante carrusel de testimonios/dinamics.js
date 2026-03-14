document.addEventListener('DOMContentLoaded', () => {
    // Testimonial data with 10 testimonials
    const testimonials = [
        {
            image: 'https://randomuser.me/api/portraits/women/1.jpg',
            text: 'Este producto ha cambiado mi vida por completo. No puedo imaginar volver a como era antes. La calidad es excepcional y el servicio al cliente es impecable.',
            author: 'María García',
            role: 'Directora de Marketing'
        },
        {
            image: 'https://randomuser.me/api/portraits/men/2.jpg',
            text: 'Increíble experiencia de compra. El equipo fue muy profesional y atento a todas mis necesidades. Recomendaría esta empresa a todos mis colegas.',
            author: 'Carlos Rodríguez',
            role: 'Ingeniero de Software'
        },
        {
            image: 'https://randomuser.me/api/portraits/women/3.jpg',
            text: 'La atención al detalle es remarkable. Cada aspecto del servicio fue pensado para maximizar la satisfacción del cliente. ¡Fenomenal!',
            author: 'Ana Martínez',
            role: 'Emprendedora'
        },
        {
            image: 'https://randomuser.me/api/portraits/men/4.jpg',
            text: 'Nunca había visto un nivel de profesionalismo así. El resultado superó todas mis expectativas. Definitivamente volveré a contratar sus servicios.',
            author: 'Luis Fernández',
            role: 'Abogado'
        },
        {
            image: 'https://randomuser.me/api/portraits/women/5.jpg',
            text: 'Simplemente outstanding. Desde el primer contacto hasta la entrega final, todo fue perfecto. El equipo demuestra verdadero compromiso con la excelencia.',
            author: 'Sofia López',
            role: 'Consultora de Negocios'
        },
        {
            image: 'https://randomuser.me/api/portraits/men/6.jpg',
            text: 'Una experiencia transformadora. El producto exceeded todas mis expectativas y el soporte post-venta es de primera categoría. Muy satisfecho.',
            author: 'Miguel Torres',
            role: 'Gerente de Ventas'
        },
        {
            image: 'https://randomuser.me/api/portraits/women/7.jpg',
            text: 'Esta empresa realmente se preocupa por sus clientes. Cada interacción fue positiva y constructiva. ¡Altamente recomendada!',
            author: 'Carmen Ruiz',
            role: 'Diseñadora Gráfica'
        },
        {
            image: 'https://randomuser.me/api/portraits/men/8.jpg',
            text: 'El mejor investimento que he hecho este año. La calidad del servicio y la atención personalizada me han dejado verdaderamente impresionado.',
            author: 'José Antonio',
            role: 'Arquitecto'
        },
        {
            image: 'https://randomuser.me/api/portraits/women/9.jpg',
            text: 'Profesionalismo excepcional combinado con creatividad innovadora. El equipo demostró ser líder en su campo. ¡Gracias por todo!',
            author: 'Elena Sánchez',
            role: 'Directora Creative'
        },
        {
            image: 'https://randomuser.me/api/portraits/men/10.jpg',
            text: 'Resultados concretos y medibles. Esta solución ha impulsado nuestro negocio a nuevos niveles de éxito. No podríamos estar más felices.',
            author: 'Antonio García',
            role: 'CEO de TechCorp'
        }
    ];

    const track = document.querySelector('.carousel-track');
    const dotsContainer = document.querySelector('.carousel-dots');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000;

    // Create testimonial elements
    testimonials.forEach((testimonial, index) => {
        const testimonialElement = document.createElement('div');
        testimonialElement.classList.add('testimonial');
        testimonialElement.innerHTML = `
            <img src="${testimonial.image}" alt="${testimonial.author}" class="testimonial-image">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <h4 class="testimonial-author">${testimonial.author}</h4>
            <p class="testimonial-role">${testimonial.role}</p>
        `;
        track.appendChild(testimonialElement);

        // Create dot
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');
    const testimonialsElements = document.querySelectorAll('.testimonial');

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });

        testimonialsElements.forEach((testimonial, index) => {
            testimonial.style.opacity = index === currentIndex ? '1' : '0';
            testimonial.style.transition = 'opacity 0.3s ease';
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoPlay();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        updateCarousel();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoPlay();
        }
    }

    // Start auto-play
    startAutoPlay();
});
