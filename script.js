 

const state = {
    player: "Gaurav",
    selectedSubject: "All",
    deck: [],
    index: 0,
    score: 0,
    streak: 0,
    correct: 0,
    answered: 0,
    shield: 1,
    shieldArmed: false,
    fiftyUsed: false,
    locked: false,
    timer: null,
    timeLeft: 20,
    sound: true,
    review: []
};

const els = {
    startScreen: document.querySelector("#startScreen"),
    gameScreen: document.querySelector("#gameScreen"),
    finishScreen: document.querySelector("#finishScreen"),
    missionMap: document.querySelector("#missionMap"),
    missionTitle: document.querySelector("#missionTitle"),
    missionText: document.querySelector("#missionText"),
    timerText: document.querySelector("#timerText"),
    timerRing: document.querySelector("#timerRing"),
    nodes: document.querySelector("#nodes"),
    questionText: document.querySelector("#questionText"),
    options: document.querySelector("#options"),
    consoleBox: document.querySelector("#consoleBox"),
    subjectTag: document.querySelector("#subjectTag"),
    difficultyTag: document.querySelector("#difficultyTag"),
    questionCounter: document.querySelector("#questionCounter"),
    confidenceRange: document.querySelector("#confidenceRange"),
    confidenceText: document.querySelector("#confidenceText"),
    nextBtn: document.querySelector("#nextBtn"),
    startBtn: document.querySelector("#startBtn"),
    playAgainBtn: document.querySelector("#playAgainBtn"),
    reviewBtn: document.querySelector("#reviewBtn"),
    playerName: document.querySelector("#playerName"),
    scoreValue: document.querySelector("#scoreValue"),
    streakValue: document.querySelector("#streakValue"),
    shieldValue: document.querySelector("#shieldValue"),
    accuracyValue: document.querySelector("#accuracyValue"),
    subjectGrid: document.querySelector("#subjectGrid"),
    fiftyBtn: document.querySelector("#fiftyBtn"),
    shieldBtn: document.querySelector("#shieldBtn"),
    leaderboard: document.querySelector("#leaderboard"),
    reviewPanel: document.querySelector("#reviewPanel"),
    reviewList: document.querySelector("#reviewList"),
    finishTitle: document.querySelector("#finishTitle"),
    finishText: document.querySelector("#finishText"),
    resetBtn: document.querySelector("#resetBtn"),
    soundBtn: document.querySelector("#soundBtn")
};

const subjects = ["All", ...new Set(questionBank.map((item) => item.subject))];

function escapeText(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function beep(type) {
    if (!state.sound) {
        return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
        return;
    }
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = type === "right" ? 740 : type === "wrong" ? 180 : 420;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.11);
}

function renderSubjects() {
    els.subjectGrid.innerHTML = "";
    subjects.forEach((subject) => {
        const btn = document.createElement("button");
        btn.className = `subject ${subject === state.selectedSubject ? "active" : ""}`;
        btn.textContent = subject;
        btn.addEventListener("click", () => {
            state.selectedSubject = subject;
            renderSubjects();
            if (!els.gameScreen.classList.contains("hidden")) {
                startGame();
            }
        });
        els.subjectGrid.appendChild(btn);
    });
}

function makeDeck() {
    const source = state.selectedSubject === "All"
        ? questionBank
        : questionBank.filter((item) => item.subject === state.selectedSubject);
    return [...source].sort(() => Math.random() - 0.5).slice(0, 5);
}

function startGame() {
    clearInterval(state.timer);
    state.player = els.playerName.value.trim() || "Player";
    state.deck = makeDeck();
    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.correct = 0;
    state.answered = 0;
    state.shield = 1;
    state.shieldArmed = false;
    state.fiftyUsed = false;
    state.locked = false;
    state.review = [];
    els.startScreen.classList.add("hidden");
    els.finishScreen.classList.add("hidden");
    els.gameScreen.classList.remove("hidden");
    els.reviewPanel.classList.add("hidden");
    updateStats();
    renderQuestion();
}

function renderNodes() {
    els.nodes.innerHTML = "";
    state.deck.forEach((_, position) => {
        const node = document.createElement("div");
        node.className = "node";
        if (position < state.index) {
            node.classList.add("done");
        }
        if (position === state.index) {
            node.classList.add("active");
        }
        node.textContent = position + 1;
        els.nodes.appendChild(node);
    });
    const progress = state.deck.length <= 1 ? 0 : (state.index / (state.deck.length - 1)) * 100;
    els.missionMap.style.setProperty("--path", `${progress}%`);
}

function renderQuestion() {
    state.locked = false;
    els.nextBtn.disabled = true;
    els.nextBtn.textContent = state.index === state.deck.length - 1 ? "Finish Mission" : "Next Question";
    els.confidenceRange.disabled = false;
    const item = state.deck[state.index];
    els.missionTitle.textContent = `Mission ${state.index + 1}`;
    els.missionText.textContent = state.shieldArmed
        ? "Shield is armed. A wrong answer will not reduce your score once."
        : "Set your confidence, then lock an answer.";
    els.subjectTag.textContent = item.subject;
    els.difficultyTag.textContent = item.difficulty;
    els.questionCounter.textContent = `${state.index + 1} / ${state.deck.length}`;
    els.questionText.textContent = item.question;
    els.options.innerHTML = "";
    item.options.forEach((text, optionIndex) => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerHTML = `<span class="key">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeText(text)}</span>`;
        btn.addEventListener("click", () => checkAnswer(optionIndex));
        els.options.appendChild(btn);
    });
    els.consoleBox.innerHTML = "<strong>Mission Console</strong><p>Choose your answer. Confidence multiplier changes your risk and reward.</p>";
    renderNodes();
    startTimer();
}

function startTimer() {
    clearInterval(state.timer);
    state.timeLeft = 20;
    updateTimer();
    state.timer = setInterval(() => {
        state.timeLeft -= 1;
        updateTimer();
        if (state.timeLeft <= 0) {
            checkAnswer(-1);
        }
    }, 1000);
}

function updateTimer() {
    els.timerText.textContent = state.timeLeft;
    els.timerRing.style.setProperty("--time-left", `${(state.timeLeft / 20) * 100}%`);
}

function checkAnswer(choice) {
    if (state.locked) {
        return;
    }
    state.locked = true;
    clearInterval(state.timer);
    els.confidenceRange.disabled = true;
    const item = state.deck[state.index];
    const confidence = Number(els.confidenceRange.value);
    const multiplier = confidence / 50;
    const buttons = [...els.options.querySelectorAll(".option")];
    const isCorrect = choice === item.answer;

    buttons.forEach((btn, optionIndex) => {
        btn.disabled = true;
        if (optionIndex === item.answer) {
            btn.classList.add("correct");
        }
        if (optionIndex === choice && !isCorrect) {
            btn.classList.add("wrong");
        }
    });

    state.answered += 1;
    let delta = 0;
    let shieldMessage = "";
    if (isCorrect) {
        delta = Math.round(100 * multiplier + state.streak * 15 + state.timeLeft * 2);
        state.score += delta;
        state.correct += 1;
        state.streak += 1;
        beep("right");
    } else {
        const penalty = Math.round(45 * multiplier);
        if (state.shieldArmed) {
            state.shieldArmed = false;
            shieldMessage = " Shield absorbed the penalty.";
        } else {
            state.score = Math.max(0, state.score - penalty);
            delta = -penalty;
        }
        state.streak = 0;
        beep("wrong");
    }

    state.review.push({
        question: item.question,
        correct: item.options[item.answer],
        picked: choice >= 0 ? item.options[choice] : "Time out",
        isCorrect,
        explain: item.explain
    });

    const result = isCorrect ? `Correct. +${delta} points.` : `Not quite. ${delta < 0 ? `${delta} points.` : ""}${shieldMessage}`;
    els.consoleBox.innerHTML = `<strong>${result}</strong><p>${escapeText(item.explain)}</p>`;
    els.nextBtn.disabled = false;
    updateStats();
}

function nextQuestion() {
    if (state.index >= state.deck.length - 1) {
        finishGame();
        return;
    }
    state.index += 1;
    renderQuestion();
}

function finishGame() {
    clearInterval(state.timer);
    els.gameScreen.classList.add("hidden");
    els.finishScreen.classList.remove("hidden");
    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
    els.finishTitle.textContent = accuracy >= 80 ? "Champion Run" : accuracy >= 50 ? "Mission Complete" : "Training Run Complete";
    els.finishText.textContent = `${state.player}, your score is ${state.score} with ${accuracy}% accuracy. Open review cards to revise the answers you missed.`;
    saveScore();
    renderLeaderboard();
    renderReview();
}

function useFifty() {
    if (state.fiftyUsed || state.locked || els.gameScreen.classList.contains("hidden")) {
        return;
    }
    state.fiftyUsed = true;
    const item = state.deck[state.index];
    const wrongButtons = [...els.options.querySelectorAll(".option")]
        .map((btn, index) => ({ btn, index }))
        .filter((entry) => entry.index !== item.answer)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
    wrongButtons.forEach((entry) => {
        entry.btn.disabled = true;
        entry.btn.style.opacity = "0.34";
    });
    els.fiftyBtn.disabled = true;
    els.consoleBox.innerHTML = "<strong>50:50 activated</strong><p>Two weaker options have been removed from this mission.</p>";
}

function armShield() {
    if (state.shield <= 0 || state.shieldArmed || state.locked || els.gameScreen.classList.contains("hidden")) {
        return;
    }
    state.shield -= 1;
    state.shieldArmed = true;
    updateStats();
    els.shieldBtn.disabled = true;
    els.consoleBox.innerHTML = "<strong>Shield armed</strong><p>Your next wrong answer will not reduce your score.</p>";
    els.missionText.textContent = "Shield is armed. A wrong answer will not reduce your score once.";
}

function updateStats() {
    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
    els.scoreValue.textContent = state.score;
    els.streakValue.textContent = state.streak;
    els.shieldValue.textContent = state.shield + (state.shieldArmed ? " armed" : "");
    els.accuracyValue.textContent = `${accuracy}%`;
    els.confidenceText.textContent = `${els.confidenceRange.value}%`;
    els.fiftyBtn.disabled = state.fiftyUsed || state.locked || els.gameScreen.classList.contains("hidden");
    els.shieldBtn.disabled = state.shield <= 0 || state.shieldArmed || state.locked || els.gameScreen.classList.contains("hidden");
}

function getBoard() {
    try {
        return JSON.parse(localStorage.getItem("quizforge-board")) || [];
    } catch (error) {
        return [];
    }
}

function saveScore() {
    const board = getBoard();
    board.push({
        name: state.player,
        score: state.score,
        accuracy: state.answered ? Math.round((state.correct / state.answered) * 100) : 0
    });
    localStorage.setItem("quizforge-board", JSON.stringify(board.sort((a, b) => b.score - a.score).slice(0, 5)));
}

function renderLeaderboard() {
    const board = getBoard();
    if (!board.length) {
        els.leaderboard.innerHTML = '<div class="rank"><span>No runs yet</span><strong>0</strong></div>';
        return;
    }
    els.leaderboard.innerHTML = board.map((entry, index) => (
        `<div class="rank"><span>${index + 1}. ${escapeText(entry.name)} (${entry.accuracy}%)</span><strong>${entry.score}</strong></div>`
    )).join("");
}

function renderReview() {
    els.reviewList.innerHTML = state.review.map((item) => (
        `<div class="review-card">
            <strong>${item.isCorrect ? "Right" : "Revise"}: ${escapeText(item.question)}</strong>
            <p>Your answer: ${escapeText(item.picked)}</p>
            <p>Correct answer: ${escapeText(item.correct)}</p>
            <p>${escapeText(item.explain)}</p>
        </div>`
    )).join("");
}

function resetGame() {
    clearInterval(state.timer);
    state.score = 0;
    state.streak = 0;
    state.correct = 0;
    state.answered = 0;
    state.shield = 1;
    state.shieldArmed = false;
    state.fiftyUsed = false;
    els.gameScreen.classList.add("hidden");
    els.finishScreen.classList.add("hidden");
    els.reviewPanel.classList.add("hidden");
    els.startScreen.classList.remove("hidden");
    updateStats();
}

els.startBtn.addEventListener("click", startGame);
els.playAgainBtn.addEventListener("click", startGame);
els.nextBtn.addEventListener("click", nextQuestion);
els.fiftyBtn.addEventListener("click", useFifty);
els.shieldBtn.addEventListener("click", armShield);
els.resetBtn.addEventListener("click", resetGame);
els.reviewBtn.addEventListener("click", () => {
    els.reviewPanel.classList.toggle("hidden");
});
els.confidenceRange.addEventListener("input", updateStats);
els.soundBtn.addEventListener("click", () => {
    state.sound = !state.sound;
    els.soundBtn.style.background = state.sound ? "#fff" : "#fee2e2";
});
els.playerName.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        startGame();
    }
});

renderSubjects();
renderLeaderboard();
updateStats();
