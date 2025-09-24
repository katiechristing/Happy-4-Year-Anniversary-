const envelope = document.getElementById('envelope');
const card = document.getElementById('card');
const cardText = document.getElementById('cardText');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');

  setTimeout(() => {
    envelope.style.display = 'none';
    card.style.display = 'block';
    launchHearts(20);
  }, 950);
});

function launchHearts(count) {
  const heartEmojis = ['💖', '💗'];
  const heartsContainer = document.getElementById('hearts');
  const textHeight = cardText.scrollHeight; 

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // random horizontal position
    heart.style.left = `${Math.random() * 90}%`;

    // random animation duration
    heart.style.animationDuration = `${6 + Math.random() * 4}s`;

    // set distance for this heart
    heart.style.setProperty('--distance', `${textHeight}px`);

    heartsContainer.appendChild(heart);
  }
}


