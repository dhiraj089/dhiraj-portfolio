// Reveal on scroll
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Navbar shrink on scroll
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('py-4', 'bg-[#050505]/90', 'backdrop-blur-md', 'border-b', 'border-white/5');
        nav.classList.remove('py-8');
    } else {
        nav.classList.remove('py-4', 'bg-[#050505]/90', 'backdrop-blur-md', 'border-b', 'border-white/5');
        nav.classList.add('py-8');
    }
});

// Parallax project cards + hero fade
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    document.querySelectorAll('.parallax-card-up').forEach((el) => {
        el.style.setProperty('--scroll-offset-up', `${scrolled * -0.05}px`);
    });
    document.querySelectorAll('.parallax-card-down').forEach((el) => {
        el.style.setProperty('--scroll-offset-down', `${scrolled * 0.05}px`);
    });

    const heroWrapper = document.getElementById('hero-content-wrapper');
    if (heroWrapper && scrolled < 800) {
        heroWrapper.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroWrapper.style.opacity = Math.max(0, 1 - scrolled / 600);
    }
});

// Mumbai local time
function updateTime() {
    const clockEl = document.getElementById('current-time');
    if (!clockEl) return;

    const now = new Date();
    const formatted = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
    clockEl.textContent = formatted;
}

setInterval(updateTime, 60000);
updateTime();
