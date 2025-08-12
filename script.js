// Live Digital Clock
const timeEl = document.getElementById('time');
const ampmEl = document.getElementById('ampm');
const toggle24 = document.getElementById('toggle24');

function pad(n) {
  return n.toString().padStart(2, '0');
}

function updateClock() {
  const now = new Date();
  let hrs = now.getHours();
  const mins = now.getMinutes();
  const secs = now.getSeconds();

  const is24 = toggle24.checked;

  let displayAMPM = '';
  let displayHour = hrs;

  if (!is24) {
    displayAMPM = hrs >= 12 ? 'PM' : 'AM';
    displayHour = hrs % 12;
    if (displayHour === 0) displayHour = 12;
  } else {
    displayAMPM = '';
  }

  const hStr = pad(displayHour);
  const mStr = pad(mins);
  const sStr = pad(secs);

  timeEl.textContent = `${hStr}:${mStr}:${sStr}`;
  ampmEl.textContent = displayAMPM;
}

// Update once immediately then every 1s
updateClock();
setInterval(updateClock, 1000);

// Optional: start with system preference for 24-hour if you want
// (Uncomment to enable. Uses locale-time style detection.)
/*
const prefers24 = Intl.DateTimeFormat().resolvedOptions().hour12 === false;
toggle24.checked = prefers24;
updateClock();
*/
