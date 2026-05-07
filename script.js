const leds = document.querySelectorAll('.led');
let currentIndex = 0;
const intervalMs = 180;

function updateLeds(index) {
  leds.forEach((led, i) => {
    led.classList.toggle('active', i === index);
  });
}

function step() {
  updateLeds(currentIndex);
  currentIndex = (currentIndex + 1) % leds.length;
}

window.addEventListener('DOMContentLoaded', () => {
  updateLeds(currentIndex);
  setInterval(step, intervalMs);
});
