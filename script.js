
let score = 0;
let timeLeft = 45;
let level = 1;
let gameRunning = false;

let timerInterval;
let eventInterval;
let decoyTimeout;

const dangerBtn = document.getElementById("dangerBtn");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const arena = document.getElementById("gameArena");
const decoyContainer = document.getElementById("decoyContainer");

const message = document.getElementById("message");
const subMessage = document.getElementById("subMessage");

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const levelDisplay = document.getElementById("level");

const chaosBar = document.getElementById("chaosBar");
const chaosText = document.getElementById("chaosText");

const statusDisplay = document.getElementById("status");
const bestScoreDisplay = document.getElementById("bestScore");

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");

const messages = [
    ["I WARNED YOU!", "Your curiosity is dangerous."],
    ["SYSTEM ERROR!", "You broke the imaginary rules."],
    ["STOP TOUCHING ME!", "I am not a toy!"],
    ["YOU AGAIN?!", "Don't you ever learn?"],
    ["THE BUTTON REMEMBERS!", "This is getting personal."],
    ["SERIOUSLY?!", "You just couldn't resist."]
];

let bestScore = Number(localStorage.getItem("dontPressBest")) || 0;

bestScoreDisplay.textContent = "Best score: " + bestScore;


// UPDATE PERSONAL BEST

function updateBestScore() {
    if (score > bestScore) {
        bestScore = score;

        localStorage.setItem("dontPressBest", bestScore);
    }

    bestScoreDisplay.textContent = "Best score: " + bestScore;
}


// MOVE DANGER BUTTON

function moveDangerButton() {
    if (!gameRunning) return;

    const x = 15 + Math.random() * 70;
    const y = 15 + Math.random() * 70;

    dangerBtn.style.left = x + "%";
    dangerBtn.style.top = y + "%";
}


// UPDATE LEVEL

function updateLevel() {
    level = Math.min(5, Math.floor(score / 3) + 1);

    levelDisplay.textContent = level;

    const chaos = Math.min(100, score * 5);

    chaosBar.style.width = chaos + "%";
    chaosText.textContent = chaos + "%";

    if (level >= 5) {
        message.textContent = "MAXIMUM CHAOS!";
        subMessage.textContent = "You have awakened the final level!";
    }
}


// RANDOM MESSAGES

function randomMessage() {
    const random = Math.floor(Math.random() * messages.length);

    message.textContent = messages[random][0];
    subMessage.textContent = messages[random][1];
}


// COUNT A PRESS

function registerPress(points = 1) {
    if (!gameRunning) return;

    score += points;

    scoreDisplay.textContent = score;

    updateLevel();
    updateBestScore();

    randomMessage();

    moveDangerButton();

    document.body.classList.remove("shake");

    void document.body.offsetWidth;

    document.body.classList.add("shake");

    statusDisplay.textContent = "SYSTEM STATUS: CHAOS DETECTED!";
}


// DANGER BUTTON CLICK

dangerBtn.addEventListener("click", () => {
    registerPress(1);
});


// CREATE FAKE BUTTONS

function createDecoy() {
    if (!gameRunning) return;

    if (decoyContainer.children.length >= 3) return;

    const fake = document.createElement("button");

    fake.className = "decoy";
    fake.textContent = "PRESS ME!";

    fake.style.left = (15 + Math.random() * 70) + "%";
    fake.style.top = (15 + Math.random() * 70) + "%";
    fake.style.transform = "translate(-50%, -50%)";

    fake.addEventListener("click", () => {
        if (!gameRunning) return;

        fake.remove();

        registerPress(2);

        message.textContent = "YOU FELL FOR A TRAP!";
        subMessage.textContent = "That was a fake button! +2 curiosity points.";
    });

    decoyContainer.appendChild(fake);

    setTimeout(() => {
        fake.remove();
    }, 5000);
}


// RANDOM GAME EVENTS

function randomEvent() {
    if (!gameRunning) return;

    const event = Math.floor(Math.random() * 4);

    if (event === 0) {
        createDecoy();

        statusDisplay.textContent = "WARNING: FAKE BUTTON DETECTED!";
    }

    else if (event === 1) {
        message.textContent = "THE BUTTON IS ESCAPING!";
        subMessage.textContent = "Can you catch it?";

        moveDangerButton();
    }

    else if (event === 2) {
        message.textContent = "SYSTEM GLITCH!";
        subMessage.textContent = "Something strange is happening.";

        document.body.classList.remove("shake");

        void document.body.offsetWidth;

        document.body.classList.add("shake");
    }

    else {
        message.textContent = "DON'T TRUST ANYTHING!";
        subMessage.textContent = "Even the screen is against you.";
    }
}


// START GAME

function startGame() {
    if (gameRunning) return;

    clearInterval(timerInterval);
    clearInterval(eventInterval);
    clearTimeout(decoyTimeout);

    score = 0;
    timeLeft = 45;
    level = 1;

    gameRunning = true;

    scoreDisplay.textContent = "0";
    timerDisplay.textContent = "45";
    levelDisplay.textContent = "1";

    chaosBar.style.width = "0%";
    chaosText.textContent = "0%";

    message.textContent = "THE EXPERIMENT HAS BEGUN!";
    subMessage.textContent = "Let's see how long you can resist.";

    statusDisplay.textContent = "SYSTEM STATUS: ACTIVE";

    popup.classList.remove("show");

    decoyContainer.innerHTML = "";

    dangerBtn.disabled = false;
    startBtn.disabled = true;

    dangerBtn.style.left = "50%";
    dangerBtn.style.top = "50%";

    // Countdown

    timerInterval = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }

    }, 1000);

    // Random events become faster at higher levels

    eventInterval = setInterval(() => {
        randomEvent();
    }, 6000);
}


// END GAME

function endGame() {
    if (!gameRunning) return;

    gameRunning = false;

    clearInterval(timerInterval);
    clearInterval(eventInterval);
    clearTimeout(decoyTimeout);

    dangerBtn.disabled = true;
    startBtn.disabled = false;

    decoyContainer.innerHTML = "";

    updateBestScore();

    statusDisplay.textContent = "SYSTEM STATUS: TERMINATED";

    popupTitle.textContent = "EXPERIMENT COMPLETED!";

    popupMessage.textContent =
        "You pressed buttons " + score +
        " times! Your final level was " + level + ".";

    popup.classList.add("show");

    message.textContent = "TIME IS UP!";
    subMessage.textContent = "The experiment has ended.";
}


// RESTART GAME

function restartGame() {
    clearInterval(timerInterval);
    clearInterval(eventInterval);
    clearTimeout(decoyTimeout);

    gameRunning = false;

    score = 0;
    timeLeft = 45;
    level = 1;

    scoreDisplay.textContent = "0";
    timerDisplay.textContent = "45";
    levelDisplay.textContent = "1";

    chaosBar.style.width = "0%";
    chaosText.textContent = "0%";

    message.textContent = "THE BUTTON IS WAITING.";
    subMessage.textContent = "Can you resist your curiosity?";

    statusDisplay.textContent = "SYSTEM STATUS: WAITING";

    dangerBtn.disabled = true;
    startBtn.disabled = false;

    dangerBtn.style.left = "50%";
    dangerBtn.style.top = "50%";

    decoyContainer.innerHTML = "";

    popup.classList.remove("show");

    document.body.classList.remove("shake");

    updateBestScore();
}


// BUTTON CONNECTIONS

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", restartGame);

playAgainBtn.addEventListener("click", startGame);


// INITIAL SETUP

dangerBtn.disabled = true;

updateBestScore();
