const heartsContainer = document.querySelector('.hearts');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('startBtn');
const music = document.getElementById('bgMusic');

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '💖';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.bottom = '-40px';
  heart.style.fontSize = (14 + Math.random() * 18) + 'px';
  heart.style.animationDuration = (5 + Math.random() * 5) + 's';
  heart.style.opacity = Math.random();
  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 250);

async function startMusic() {
  try {
    music.muted = false;
    await music.play();
    overlay.style.display = 'none';
  } catch (e) {
    overlay.style.display = 'flex';
  }
}

window.addEventListener('load', async () => {
  try {
    await music.play();
    overlay.style.display = 'none';
  } catch (e) {
    overlay.style.display = 'flex';
  }
});

startBtn.addEventListener('click', startMusic);
document.body.addEventListener('click', async () => {
  if (!music.paused) return;
  try {
    music.muted = false;
    await music.play();
    overlay.style.display = 'none';
  } catch (e) {}
}, { once: true });