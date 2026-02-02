document.addEventListener('DOMContentLoaded', function () {

    var navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    var hamburger = document.querySelector('.hamburger');
    var mobileMenu = document.querySelector('.mobile-menu');
    var mobileClose = document.querySelector('.mobile-close');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function () {
            mobileMenu.classList.add('open');
        });
    }
    if (mobileClose && mobileMenu) {
        mobileClose.addEventListener('click', function () {
            mobileMenu.classList.remove('open');
        });
    }
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                mobileMenu.classList.remove('open');
            });
        });
    }

    var reveals = document.querySelectorAll('.reveal');
    function checkReveal() {
        reveals.forEach(function (el) {
            var windowHeight = window.innerHeight;
            var revealTop = el.getBoundingClientRect().top;
            var revealPoint = 80;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    var counters = document.querySelectorAll('.stat-number');
    var countersAnimated = false;

    function animateCounter(el, target, duration) {
        var start = performance.now();
        var startVal = 0;
        function update(now) {
            var elapsed = now - start;
            var progress = Math.min(elapsed / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.round(startVal + (target - startVal) * eased);
            el.textContent = current.toLocaleString() + (el.dataset.suffix || '');
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }

    function checkCounters() {
        if (countersAnimated) return;
        var statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;
        var rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            countersAnimated = true;
            counters.forEach(function (el) {
                var target = parseInt(el.dataset.target, 10);
                animateCounter(el, target, 1600);
            });
        }
    }
    window.addEventListener('scroll', checkCounters);
    checkCounters();

    var heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        for (var i = 0; i < 16; i++) {
            var p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = (40 + Math.random() * 40) + '%';
            p.style.animationDelay = (Math.random() * 4) + 's';
            p.style.animationDuration = (3 + Math.random() * 3) + 's';
            p.style.width = (1 + Math.random() * 2) + 'px';
            p.style.height = p.style.width;
            heroParticles.appendChild(p);
        }
    }

    var galleryFilters = document.querySelectorAll('.gallery-filter-btn');
    var galleryItems = document.querySelectorAll('.gallery-page-item');

    galleryFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            galleryFilters.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            var filter = btn.dataset.filter;
            galleryItems.forEach(function (item) {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    item.style.pointerEvents = 'auto';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.92)';
                    item.style.pointerEvents = 'none';
                }
            });
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
