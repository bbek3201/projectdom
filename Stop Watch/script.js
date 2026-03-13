// 1. Элементүүдээ барих

const hoursDisplay = document.getElementById("hours");

const minutesDisplay = document.getElementById("minutes");

const secondsDisplay = document.getElementById("seconds");

const startBtn = document.getElementById("start");

const stopBtn = document.getElementById("stop");

const resetBtn = document.getElementById("reset");

// 2. Шаардлагатай хувьсагчид

let seconds = 0;

let timer = null;

// 3. Цагийг шинэчлэх функц (Энийг заавал нэмэх ёстой)

function updateTime() {
  seconds++;

  let hrs = Math.floor(seconds / 3600);

  let mins = Math.floor((seconds - hrs * 3600) / 60);

  let secs = seconds % 60;

  hoursDisplay.innerText = (hrs < 10 ? "0" + hrs : hrs) + ":";

  minutesDisplay.innerText = (mins < 10 ? "0" + mins : mins) + ":";

  secondsDisplay.innerText = secs < 10 ? "0" + secs : secs;
}

startBtn.addEventListener("click", () => {
  if (timer) return;

  timer = setInterval(updateTime, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);

  timer = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);

  timer = null;

  seconds = 0;

  hoursDisplay.innerText = "00:";

  minutesDisplay.innerText = "00:";

  secondsDisplay.innerText = "00";
});
