const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');
const modal = document.getElementById('resultModal');
const gif = modal.querySelector('img');

function moveNoButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
}

/* NO button behavior */
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});

noBtn.addEventListener('mouseover', moveNoButton);

/* YES button → open modal */
yesBtn.addEventListener('click', () => {
  modal.style.display = 'block';
  navigator.vibrate?.(100);
});

/* CLICK GIF → return to home */
gif.addEventListener('click', () => {
  modal.style.display = 'none';
});
