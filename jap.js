let currentCount = Number(localStorage.getItem("jap_current")) || 0;
let malaCount = Number(localStorage.getItem("jap_malas")) || 0;
let totalJapa = Number(localStorage.getItem("jap_total")) || 0;
let targetMalas = Number(localStorage.getItem("jap_target_malas")) || 16;
let dailyGoal = targetMalas * 108;

let elapsedSeconds = Number(localStorage.getItem("jap_seconds")) || 0;
let timerInterval = null;
let isTimerRunning = false;

const countEl = document.getElementById("japCount");
const malaEl = document.getElementById("malaCount");
const totalEl = document.getElementById("totalJapa");
const japCard = document.getElementById("japCard");
const japCircle = document.getElementById("japCircle");
const progressFill = document.getElementById("progressFill");
const goalText = document.getElementById("goalText");
const backHomeBtn = document.getElementById("backHomeBtn");

const targetSetter = document.getElementById("targetSetter");
const targetInput = document.getElementById("targetInput");
const updateTargetBtn = document.getElementById("updateTargetBtn");
const targetMessage = document.getElementById("targetMessage");

const timerDisplay = document.getElementById("timerDisplay");
const japTimer = document.getElementById("japTimer");

function updateScreen() {
    countEl.textContent = currentCount;
    malaEl.textContent = malaCount;
    totalEl.textContent = totalJapa.toLocaleString();

    const degrees = (currentCount / 108) * 360;
    japCircle.style.background = `conic-gradient(#f97316 ${degrees}deg, #e5e7eb ${degrees}deg)`;

    const percentage = Math.min((totalJapa / dailyGoal) * 100, 100);
    progressFill.style.width = percentage + "%";
    goalText.textContent = `${totalJapa.toLocaleString()} / ${dailyGoal.toLocaleString()} Japs (${targetMalas} Malas)`;
}

function saveProgress() {
    localStorage.setItem("jap_current", currentCount);
    localStorage.setItem("jap_malas", malaCount);
    localStorage.setItem("jap_total", totalJapa);
    localStorage.setItem("jap_target_malas", targetMalas);
}

function formatTime(totalSecs) {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const paddedMins = String(mins).padStart(2, "0");
    const paddedSecs = String(secs).padStart(2, "0");

    if (hrs > 0) {
        return `${hrs}:${paddedMins}:${paddedSecs}`;
    }
    return `${paddedMins}:${paddedSecs}`;
}

function startTimer() {
    if (isTimerRunning) return;
    isTimerRunning = true;
    japTimer.style.opacity = "1";

    timerInterval = setInterval(function () {
        elapsedSeconds++;
        timerDisplay.textContent = formatTime(elapsedSeconds);
        localStorage.setItem("jap_seconds", elapsedSeconds);
    }, 1000);
}

function toggleTimer() {
    if (isTimerRunning) {
        clearInterval(timerInterval);
        isTimerRunning = false;
        japTimer.style.opacity = "0.65";
    } else {
        startTimer();
    }
}

function spawnFloatingText(event) {
    const naam = document.createElement("span");
    naam.className = "floating-naam";
    naam.textContent = "राधा";

    naam.style.left = event.clientX + "px";
    naam.style.top = event.clientY + "px";

    document.body.appendChild(naam);

    setTimeout(function () {
        naam.remove();
    }, 1000);
}

function handleJapTap(event) {
    startTimer();
    spawnFloatingText(event);

    currentCount++;
    totalJapa++;

    if (currentCount === 108) {
        malaCount++;
        currentCount = 0;
    }

    updateScreen();
    saveProgress();
}

function updateTarget() {
    const value = Number(targetInput?.value);

    if (!Number.isFinite(value) || value < 1 || value > 1000) {
        targetMessage.style.color = "#b91c1c";
        targetMessage.textContent = "Please enter a valid number of malas (1 to 1000).";
        return;
    }

    targetMalas = value;
    dailyGoal = targetMalas * 108;
    targetInput.value = "";

    saveProgress();
    updateScreen();

    targetMessage.style.color = "#15803d";
    targetMessage.textContent = `Goal updated to ${targetMalas} Malas (${dailyGoal.toLocaleString()} Japs)! ✅`;

    setTimeout(() => {
        targetMessage.textContent = "";
    }, 3000);
}

updateScreen();
timerDisplay.textContent = formatTime(elapsedSeconds);

japCard.addEventListener("click", handleJapTap);
japTimer.addEventListener("click", toggleTimer);
updateTargetBtn.addEventListener("click", updateTarget);

targetSetter.addEventListener("click", function (event) {
    event.stopPropagation();
});

targetInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        updateTarget();
    }
});

if (backHomeBtn) {
    backHomeBtn.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}
