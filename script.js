// Envelope open
const envelope = document.getElementById('envelope');
const letterInside = document.getElementById('letterInside');
const photoCard = document.querySelector('.photo-card');

envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
    letterInside.classList.toggle('show');
    photoCard.classList.toggle('show');
});

// Floating hearts
const heartsContainer = document.getElementById('hearts-container');

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.textContent = Math.random() > 0.5 ? '❤️' : '💖';
    heartsContainer.appendChild(heart);

    // Animate heart and remove after done
    heart.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-350px)', opacity: 0 }
    ], {
        duration: Math.random() * 4000 + 4000, // 4-8s
        iterations: 1,
        easing: 'linear'
    }).onfinish = () => heart.remove();
}

// Continuously create hearts
setInterval(createHeart, 800); // every 0.8 seconds
