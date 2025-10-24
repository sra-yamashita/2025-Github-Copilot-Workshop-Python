
let timer;
let timeLeft = 25 * 60;
let running = false;
let roundsDone = 0;
let focusMinutes = 0;
let mode = 'work'; // 'work' or 'break'

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;
const circle = document.getElementById('progress-bar');
const circleLength = 2 * Math.PI * 100; // r=100

function updateDisplay() {
    const min = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const sec = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timer-display').textContent = `${min}:${sec}`;
    // 円形プログレスバー
    let percent = 1;
    if (mode === 'work') {
        percent = timeLeft / WORK_TIME;
    } else {
        percent = timeLeft / BREAK_TIME;
    }
    circle.setAttribute('stroke-dashoffset', circleLength * (1 - percent));
}

function updateStatus() {
    document.getElementById('status-label').textContent = mode === 'work' ? '作業中' : '休憩中';
}

function updateProgress() {
    document.getElementById('rounds-done').textContent = roundsDone;
    document.getElementById('focus-minutes').textContent = focusMinutes;
}

function startTimer() {
    if (running) return;
    running = true;
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            running = false;
            if (mode === 'work') {
                roundsDone++;
                focusMinutes += WORK_TIME / 60;
                mode = 'break';
                timeLeft = BREAK_TIME;
                alert('作業終了！休憩しましょう');
            } else {
                mode = 'work';
                timeLeft = WORK_TIME;
                alert('休憩終了！作業を再開しましょう');
            }
            updateStatus();
            updateProgress();
            updateDisplay();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    running = false;
    mode = 'work';
    timeLeft = WORK_TIME;
    updateStatus();
    updateDisplay();
}

document.getElementById('start-btn').onclick = startTimer;
document.getElementById('reset-btn').onclick = resetTimer;

updateStatus();
updateProgress();
updateDisplay();
