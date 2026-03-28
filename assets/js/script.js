// ===== ГЛАВНЫЙ JS-ФАЙЛ =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. БУРГЕР-МЕНЮ =====
    const burgerBtn = document.querySelector('.burger-menu');
    const nav = document.querySelector('nav');
    
    if (burgerBtn && nav) {
        burgerBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            burgerBtn.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
        });
        
        // Закрываем меню при клике на ссылку
        document.querySelectorAll('nav ul li a').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                burgerBtn.innerHTML = '☰';
            });
        });
    }
    
    // ===== 2. КНОПКА "НАВЕРХ" =====
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== 3. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ =====
    const animatedElements = document.querySelectorAll('.card, .photo-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px' });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // ===== 4. МОДАЛЬНОЕ ОКНО ДЛЯ ФОТО =====
    const photos = document.querySelectorAll('.photo-item img, .card-img');
    const modal = document.createElement('div');
    modal.className = 'modal';
    document.body.appendChild(modal);
    
    const modalImg = document.createElement('img');
    modal.appendChild(modalImg);
    
    const modalClose = document.createElement('span');
    modalClose.className = 'modal-close';
    modalClose.innerHTML = '×';
    modal.appendChild(modalClose);
    
    photos.forEach(photo => {
        photo.addEventListener('click', function(e) {
            e.stopPropagation();
            modalImg.src = this.src;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    modal.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    modalImg.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // ===== 5. ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('nav ul li a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // ===== 6. ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ===== 7. ПРОВЕРКА НА МОБИЛЬНОЕ УСТРОЙСТВО =====
    if (window.innerWidth > 768) {
        // Дополнительные эффекты только для десктопа
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
    
    // ===== 8. ОБРАБОТКА ОШИБОК ЗАГРУЗКИ ИЗОБРАЖЕНИЙ =====
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Ошибка загрузки изображения:', this.src);
            this.style.backgroundColor = '#e2e8f0';
            this.style.padding = '20px';
            this.alt = 'Изображение не загрузилось';
        });
    });
    
    console.log('Сайт-визитка успешно загружен!');
});