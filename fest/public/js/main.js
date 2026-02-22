// Countdown Timer
const festDate = new Date('March 15, 2026 09:00:00').getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const gap = festDate - now;

    if (gap > 0) {
        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        if(document.getElementById('days')) {
            document.getElementById('days').innerText = d < 10 ? '0' + d : d;
            document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
            document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
            document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
        }
    }
};

setInterval(updateCountdown, 1000);

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('bg-dark', 'shadow');
    } else {
        // nav.classList.remove('bg-dark', 'shadow');
        // Kept dark for visibility, can toggle transparency here
    }
});

// Fetch Events for Homepage (optional snippet)
async function loadFeaturedEvents() {
    try {
        const res = await fetch('/api/v1/events');
        const data = await res.json();
        // Logic to populate events if needed on home page
    } catch (err) {
        console.error(err);
    }
}
