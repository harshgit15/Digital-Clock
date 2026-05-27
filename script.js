let hour = document.querySelector("#hrs");
let minutes = document.querySelector("#min");
let seconds = document.querySelector("#sec");

setInterval(() => {
  let now = new Date();
  let hrs = now.getHours().toString();
  let min = now.getMinutes().toString();
  let sec = now.getSeconds().toString();

  let currentHour = hrs.padStart(2, "0");
  hour.innerText = currentHour;

  let currentMinutes = min.padStart(2, "0");
  minutes.innerText = currentMinutes;

  let currentSeconds = sec.padStart(2, "0");
  seconds.innerText = currentSeconds;
}, 1000);
