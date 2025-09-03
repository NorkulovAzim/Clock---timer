const hours = document.getElementById("hours1");
const minutes = document.getElementById("minutes1");
const seconds = document.getElementById("seconds1");

function formatTime(unit) {
  return unit < 10 ? "0" + unit : unit;
}

function updateClock() {
  const time = new Date();
  hours.textContent = formatTime(time.getHours());
  minutes.textContent = formatTime(time.getMinutes());
  seconds.textContent = formatTime(time.getSeconds());
}

updateClock();

setInterval(updateClock, 1000);

let count = 0;
let interval = null;

const countText = document.getElementById("count");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

startBtn.addEventListener("click", () => {
  if (interval);
  interval = setInterval(() => {
    count++;
    countText.textContent = count;
  }, 100);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  count = 0;
  countText.textContent = count;
});
