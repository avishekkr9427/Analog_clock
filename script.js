// Helper function
function formatTime(num) {
  return num < 10 ? "0" + num : num;
}

function updateClock() {
  const now = new Date();
  const seconds = now.getSeconds();
  const milliseconds = now.getMilliseconds();
  const minutes = now.getMinutes();
  const hours   = now.getHours();

  // -------- Analog Clock --------
  const secDeg = ((seconds + milliseconds / 1000) / 60) * 360;
  const minDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hourDeg = (hours % 12 / 12) * 360 + (minutes / 60) * 30;

  document.getElementById("second").style.transform = `rotate(${secDeg}deg)`;
  document.getElementById("minute").style.transform = `rotate(${minDeg}deg)`;
  document.getElementById("hour").style.transform   = `rotate(${hourDeg}deg)`;

  // -------- Digital Clock --------
  let h = hours % 12 || 12;
  let ampm = hours >= 12 ? "PM" : "AM";
  let timeStr = `${formatTime(h)}:${formatTime(minutes)}:${formatTime(seconds)} ${ampm}`;
  document.getElementById("digital").textContent = timeStr;
}

// Run ~60 times per second for smoothness
setInterval(updateClock, 50);
updateClock();
