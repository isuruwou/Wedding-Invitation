/* ============================================
   CHAMIKARA & UPDYA - WEDDING INVITATION
   Interactive JavaScript
   ============================================ */

// --- Preloader ---
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        initParticles();
        initAOS();
    }, 2000);
});

// Prevent scroll during preload
document.body.style.overflow = 'hidden';

// --- Countdown Timer ---
function updateCountdown() {
    const weddingDate = new Date('2026-06-21T09:30:00+05:30'); // Sri Lanka time
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Animate number changes
    animateNumber(daysEl, days);
    animateNumber(hoursEl, hours);
    animateNumber(minutesEl, minutes);
    animateNumber(secondsEl, seconds);
}

function animateNumber(el, newValue) {
    if (el.textContent !== String(newValue)) {
        el.style.transform = 'translateY(-5px)';
        el.style.opacity = '0.5';
        setTimeout(() => {
            el.textContent = newValue;
            el.style.transform = 'translateY(0)';
            el.style.opacity = '1';
        }, 150);
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --- Particle System ---
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = Math.min(50, Math.floor(width / 25));

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = -(Math.random() * 0.3 + 0.1);
            this.speedX = (Math.random() - 0.5) * 0.2;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
            this.color = Math.random() > 0.5 ? '200, 169, 81' : '232, 212, 139';
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.opacity -= this.fadeSpeed;

            if (this.opacity <= 0 || this.y < -10) {
                this.reset();
                this.y = height + 10;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

// --- Custom AOS (Animate On Scroll) ---
function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, parseInt(delay));
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// --- Navigation Active State ---
function updateNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#main-nav a');
    const scrollPos = window.scrollY + window.innerHeight / 3;

    sections.forEach(section => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < bottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateNav);

// --- Smooth Scroll ---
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

// --- RSVP Form ---
const rsvpForm = document.getElementById('rsvp-form');
const rsvpSuccess = document.getElementById('rsvp-success');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => data[key] = value);

        // Simple validation animation
        const btn = this.querySelector('.btn-rsvp');
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;

        // Simulate sending (replace with actual API call)
        setTimeout(() => {
            rsvpForm.style.display = 'none';
            rsvpSuccess.classList.remove('hidden');
            rsvpSuccess.style.animation = 'fadeInUp 0.8s ease forwards';

            // Save to localStorage as backup
            const rsvpData = JSON.parse(localStorage.getItem('wedding_rsvp') || '[]');
            rsvpData.push({ ...data, timestamp: new Date().toISOString() });
            localStorage.setItem('wedding_rsvp', JSON.stringify(rsvpData));

            console.log('RSVP Data:', data);
        }, 1500);
    });
}

// --- Music Toggle (placeholder for actual audio) ---
const musicBtn = document.getElementById('music-toggle');
let isPlaying = false;

if (musicBtn) {
    musicBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        musicBtn.classList.toggle('playing', isPlaying);

        // To add actual music, uncomment below and add an audio file:
        // const audio = document.getElementById('bg-music');
        // if (isPlaying) { audio.play(); } else { audio.pause(); }
    });
}

// --- Parallax Effect on Hero ---
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    const scrolled = window.scrollY;

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
    }
});

// --- Gallery Hover Effect ---
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.03)';
    });
    item.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// --- Typing Effect for Names (Optional Enhancement) ---
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// --- Easter Egg: Konami Code shows confetti ---
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        launchConfetti();
    }
});

function launchConfetti() {
    const colors = ['#C8A951', '#6B1D2A', '#E8D48B', '#FDF8F0', '#A08030'];
    for (let i = 0; i < 100; i++) {
        createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
    }
}

function createConfettiPiece(color) {
    const piece = document.createElement('div');
    piece.style.cssText = `
        position: fixed;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${color};
        left: ${Math.random() * 100}vw;
        top: -10px;
        z-index: 10001;
        pointer-events: none;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        animation: confettiFall ${Math.random() * 3 + 2}s ease-in forwards;
    `;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
`;
document.head.appendChild(confettiStyle);

// --- Double-tap to trigger confetti on mobile ---
let lastTap = 0;
document.querySelector('.footer-hearts')?.addEventListener('touchend', (e) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    if (tapLength < 300 && tapLength > 0) {
        launchConfetti();
        e.preventDefault();
    }
    lastTap = currentTime;
});

// Also trigger confetti on clicking the footer hearts
document.querySelector('.footer-hearts')?.addEventListener('click', () => {
    launchConfetti();
});
