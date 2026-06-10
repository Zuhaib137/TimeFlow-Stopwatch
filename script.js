const timeDisplay = document.querySelector(".timeDisplay");

const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const restartBtn = document.getElementById("restart-btn");

const lapBtn = document.querySelector(".lap");
const lapContainer = document.getElementById("lapContainer");

let milsec = 0;
let sec = 0;
let min = 0;

let timerId = null;
let lapCount = 1;

startBtn.addEventListener("click", () => {

    if (timerId !== null) {
        clearInterval(timerId);
    }

    timerId = setInterval(startTimer, 10);
});

stopBtn.addEventListener("click", () => {

    clearInterval(timerId);
    timerId = null;
});

restartBtn.addEventListener("click", () => {

    clearInterval(timerId);

    timerId = null;

    milsec = 0;
    sec = 0;
    min = 0;

    lapCount = 1;

    lapContainer.innerHTML = "";

    timeDisplay.innerHTML = "00 : 00 : 00";
});

function startTimer() {

    milsec++;

    if (milsec === 100) {

        milsec = 0;
        sec++;

        if (sec === 60) {

            sec = 0;
            min++;
        }
    }

    let milliseconds = milsec < 10 ? `0${milsec}` : milsec;
    let seconds = sec < 10 ? `0${sec}` : sec;
    let minutes = min < 10 ? `0${min}` : min;

    timeDisplay.innerHTML =
        `${minutes} : ${seconds} : ${milliseconds}`;
}

lapBtn.addEventListener("click", () => {

    if (min === 0 && sec === 0 && milsec === 0) return;

    if (timerId === null) return;

    let milliseconds = milsec < 10 ? `0${milsec}` : milsec;
    let seconds = sec < 10 ? `0${sec}` : sec;
    let minutes = min < 10 ? `0${min}` : min;

    const lapTime =
        `${minutes} : ${seconds} : ${milliseconds}`;

    const lapElement = document.createElement("p");

    lapElement.textContent =
        `Lap ${lapCount++} • ${lapTime}`;

    lapContainer.prepend(lapElement);
});