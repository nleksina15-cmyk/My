const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const music = document.getElementById('music');

// Запускаем музыку при первом клике (браузеры блокируют автовоспроизведение)
document.body.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        music.volume = 0.5; // Громкость 50%
    }
}, { once: true }); // Сработает только один раз

const phrases = [
    "Нет",
    "Ты уверена?",
    "Серьезно?",
    "Подумай еще раз!",
    "Последний шанс!",
    "Не разбивай мне сердце 💔",
    "Я буду плакать...",
    "Ну пожалуйста!",
    "Ладно, я поняла...",
    "ШУТКА! Жми ДА! 😡"
];

let phraseIndex = 0;
let currentSize = 1.2;

noBtn.addEventListener('click', () => {
    phraseIndex++;
    if (phraseIndex < phrases.length) {
        noBtn.innerText = phrases[phraseIndex];
    } else {
        noBtn.innerText = "Всё, выхода нет :)";
        noBtn.style.backgroundColor = "#ff0000";
        noBtn.style.color = "#fff";
    }

    currentSize += 0.3;
    yesBtn.style.fontSize = `${currentSize}rem`;
    yesBtn.style.padding = `${currentSize * 10}px ${currentSize * 20}px`;
    
    const randomRotate = Math.floor(Math.random() * 10) - 5;
    yesBtn.style.transform = `rotate(${randomRotate}deg)`;
});

yesBtn.addEventListener('click', () => {
    questionScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');
    startConfetti();
});

function startConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d6d', '#ffccd5']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d6d', '#ffccd5']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}