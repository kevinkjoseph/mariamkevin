document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top on load
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Loader logic
    const loader = document.querySelector('.loader-wrapper');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    });





    // Countdown Timer Logic
    const weddingDate = new Date("December 27, 2026 12:30:00").getTime();
    const countdownTimer = document.getElementById("countdown-timer");
    
    if (countdownTimer) {
        const x = setInterval(() => {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysEl = document.getElementById("days");
            const hoursEl = document.getElementById("hours");
            const minutesEl = document.getElementById("minutes");
            const secondsEl = document.getElementById("seconds");

            if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');

            if (distance < 0) {
                clearInterval(x);
                countdownTimer.innerHTML = "Wedding Started!";
            }
        }, 1000);
    }

    // Bottom Nav Scroll Spy & Click Handling
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('section');

    const setActiveNav = () => {
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });

        navBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('href') === `#${currentSection}`) {
                btn.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', setActiveNav);

    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });

    // RSVP Form Logic
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpModal = document.getElementById('rsvp-success');
    const closeModal = document.getElementById('close-modal');

    if (rsvpForm && rsvpModal) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = rsvpForm.querySelector('button');
            submitBtn.innerText = "Submitting...";
            submitBtn.disabled = true;

            setTimeout(() => {
                rsvpModal.style.display = 'flex';
                rsvpForm.reset();
                if (submitBtn) {
                    submitBtn.innerText = "Confirm RSVP";
                    submitBtn.disabled = false;
                }
            }, 1500);
        });
    }

    if (closeModal && rsvpModal) {
        closeModal.addEventListener('click', () => {
            rsvpModal.style.display = 'none';
        });
    }

    // Close modal on escape or background click
    window.addEventListener('click', (e) => {
        if (rsvpModal && e.target === rsvpModal) {
            rsvpModal.style.display = 'none';
        }
    });

    // Our Photos gallery: arrows, swipe gestures and photo dots
    const photoSlider = document.getElementById('photoSlider');
    const photoViewport = document.getElementById('photoViewport');
    const photoTrack = document.getElementById('photoTrack');
    const photoDotsContainer = document.getElementById('photoDots');
    const photoCounter = document.getElementById('photoCounter');

    if (photoSlider && photoViewport && photoTrack && photoDotsContainer && photoCounter) {
        const photoSlides = Array.from(photoTrack.querySelectorAll('.photo-slide'));
        const photoCount = photoSlides.length;
        let activePhoto = 0;
        let touchStartX = 0;
        let touchStartY = 0;

        const photoDots = photoSlides.map((_, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'photo-dot';
            dot.setAttribute('aria-label', `Show photo ${index + 1}`);
            dot.addEventListener('click', () => showPhoto(index));
            photoDotsContainer.appendChild(dot);
            return dot;
        });

        function showPhoto(index) {
            activePhoto = (index + photoCount) % photoCount;
            photoTrack.style.transform = `translateX(-${activePhoto * 100}%)`;
            photoDots.forEach((dot, dotIndex) => {
                const isActive = dotIndex === activePhoto;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
            photoCounter.textContent = `${String(activePhoto + 1).padStart(2, '0')} / ${String(photoCount).padStart(2, '0')}`;
        }

        photoSlider.querySelector('.photo-prev')?.addEventListener('click', () => showPhoto(activePhoto - 1));
        photoSlider.querySelector('.photo-next')?.addEventListener('click', () => showPhoto(activePhoto + 1));

        photoViewport.addEventListener('touchstart', (event) => {
            touchStartX = event.changedTouches[0].screenX;
            touchStartY = event.changedTouches[0].screenY;
        }, { passive: true });

        photoViewport.addEventListener('touchend', (event) => {
            const deltaX = event.changedTouches[0].screenX - touchStartX;
            const deltaY = event.changedTouches[0].screenY - touchStartY;
            if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
                showPhoto(activePhoto + (deltaX < 0 ? 1 : -1));
            }
        }, { passive: true });

        photoSlider.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') showPhoto(activePhoto - 1);
            if (event.key === 'ArrowRight') showPhoto(activePhoto + 1);
        });

        showPhoto(0);
    }

});
