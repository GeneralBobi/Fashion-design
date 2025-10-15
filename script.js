const container = document.querySelector('.container');
const slides = document.querySelectorAll('.slide');
const infoToggles = document.querySelectorAll('.info-toggle');

let currentIndex = 0;
const totalSlides = slides.length;

function goToSlide(index) {
    if (index < 0) {
        index = 0;
    } else if (index >= totalSlides) {
        index = totalSlides - 1;
    }
    container.style.transform = `translateX(-${index * 100}vw)`;
    currentIndex = index;
}

// Keyboard navigation
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
        goToSlide(currentIndex - 1);
    }
});

// Info Panel Toggle
infoToggles.forEach((toggle, index) => {
    toggle.addEventListener('click', () => {
        const infoPanel = slides[index].querySelector('.info');
        infoPanel.classList.toggle('active');
    });
});

// Basic touch/mouse swipe detection
let startX = 0;
let endX = 0;

container.addEventListener('mousedown', (e) => {
    startX = e.pageX;
});

container.addEventListener('mouseup', (e) => {
    endX = e.pageX;
    handleSwipe();
});

container.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX;
});

container.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].pageX;
    handleSwipe();
});

function handleSwipe() {
    const threshold = 100; // Minimum swipe distance
    if (startX - endX > threshold) {
        // Swiped left
        goToSlide(currentIndex + 1);
    } else if (endX - startX > threshold) {
        // Swiped right
        goToSlide(currentIndex - 1);
    }
}
