let currentCount = Number(localStorage.getItem("jap_current")) || 0;
let malaCount = Number(localStorage.getItem("jap_malas")) || 0;
let totalJapa = Number(localStorage.getItem("jap_total")) || 0;
const dailyGoal = 1728;

const countEl = document.getElementById("japCount");
const malaEl = document.getElementById("malaCount");
const totalEl = document.getElementById("totalJapa");
const japCard = document.getElementById("japCard");
const progressFill = document.getElementById("progressFill");
const goalText = document.getElementById("goalText");
const backHomeBtn = document.getElementById("backHomeBtn");

function updateScreen() {
    countEl.textContent = currentCount;
    malaEl.textContent = malaCount;
    totalEl.textContent = totalJapa.toLocaleString();

    const percentage = Math.min((totalJapa / dailyGoal) * 100, 100);
    progressFill.style.width = percentage + "%";
    goalText.textContent = `${totalJapa.toLocaleString()} / ${dailyGoal.toLocaleString()} Japs`;
}

function saveProgress() {
    localStorage.setItem("jap_current", currentCount);
    localStorage.setItem("jap_malas", malaCount);
    localStorage.setItem("jap_total", totalJapa);
}

function handleJapTap() {
    currentCount++;
    totalJapa++;

    if (currentCount === 108) {
        malaCount++;
        currentCount = 0;
    }

    updateScreen();
    saveProgress();
}

updateScreen();

// Single listener on the entire white card
japCard.addEventListener("click", handleJapTap);

if (backHomeBtn) {
    backHomeBtn.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}
