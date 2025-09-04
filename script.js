const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hearts = document.getElementById('hearts');
const bgMusic = document.getElementById('bgMusic');

// 🎵 Ensure music plays on mobile (requires user interaction)
document.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
  }
}, { once: true });

yesBtn.addEventListener('click', () => {
  hearts.style.display = 'block';
  launchConfetti();
});

function launchConfetti() {
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.background = `hsl(${Math.random()*360}, 80%, 60%)`;
    conf.style.animationDuration = (2 + Math.random() * 2) + 's';
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 4000);
  }
}

noBtn.addEventListener('mouseover', () => {
  const x = Math.floor(Math.random() * 200) - 100;
  const y = Math.floor(Math.random() * 200) - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Lightbox functionality
const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Optional: Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

window.addEventListener('DOMContentLoaded', function() {
  const bgMusic = document.getElementById('bgMusic');
  if (bgMusic) {
    bgMusic.play().catch(() => {
      // Autoplay might be blocked; you can prompt user to interact
    });
  }
});

const apologyMessage = `My Love,

I know I’ve hurt you with my anger, and my heart aches for the pain I’ve caused. You deserve nothing but tenderness, 
yet I let my temper take away the warmth you should always feel from me.
You are my peace, my safe place, my joy. Without your smile, my world feels cold and empty. 
I promise to soften my words, to calm my heart, and to love you with patience and care.
Please forgive me, my love. I never want to be the reason for your tears.
I only want to be the reason behind your brightest smiles. 💕`;

let i = 0;
function typeApology() {
  if (i < apologyMessage.length) {
    document.getElementById('apologyText').textContent += apologyMessage.charAt(i);
    i++;
    setTimeout(typeApology, 30);
  }
}
window.addEventListener('DOMContentLoaded', typeApology);

// Floating hearts background
function createHeart() {
  const heartBg = document.getElementById('heartBg');
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (4 + Math.random() * 3) + 's';
  heart.textContent = '💖';
  heartBg.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 600);
