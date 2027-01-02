const timeInput = document.getElementById('time');
const lengthSelect = document.getElementById('length');
const nowButton = document.getElementById('now');
const nowLine = document.getElementById('nowline');
const list = document.getElementById('list');

const pad = (n) => String(n).padStart(2, '0');

// The device's current time as "HH:MM".
function clock() {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function duration(total) {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return minutes ? `${hours} h ${minutes} min` : `${hours} h`;
}

function advice(slept) {
  if (slept >= 420) return 'Recommended';
  if (slept >= 360) return 'Short night';
  return 'Nap only, too short for a night';
}

// Show the wake-up times for 6, 5, 4 and 3 sleep cycles.
function showWakeTimes() {
  if (!timeInput.value) {
    list.innerHTML = '<li class="glass"><span>Enter a time to see when to wake up.</span></li>';
    return;
  }

  const start = toMinutes(timeInput.value);

  list.innerHTML = [6, 5, 4, 3].map((cycles) => {
    const slept = cycles * Number(lengthSelect.value);
    const wake = (start + slept) % 1440;
    const style = slept >= 420 ? 'glass good' : 'glass';

    return `
      <li class="${style}">
        <b>${pad(Math.floor(wake / 60))}:${pad(wake % 60)}</b>
        <span>${cycles} cycles, ${duration(slept)}<br>${advice(slept)}</span>
      </li>`;
  }).join('');
}

// Keep the button label and the dotted "now" line up to date.
function updateClock() {
  nowButton.textContent = `Use my device's time (${clock()})`;
  nowLine.style.left = `${Math.min(toMinutes(clock()) / 1440 * 100, 99.4)}%`;
  nowLine.hidden = false;
}

function useDeviceTime() {
  timeInput.value = clock();
  updateClock();
  showWakeTimes();
}

timeInput.addEventListener('input', showWakeTimes);
lengthSelect.addEventListener('change', showWakeTimes);
nowButton.addEventListener('click', useDeviceTime);

setInterval(updateClock, 5000);
useDeviceTime();

// Offline support for the installed app.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
