document.addEventListener("DOMContentLoaded", () => {
    // --- State ---
    let currentQuestionIndex = 0;
    let scores = {
        S1: 0,
        S2: 0,
        Ac1: 0,
        Ac2: 0
    };

    // --- DOM Elements ---
    const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const loadingScreen = document.getElementById("loading-screen");
    const resultScreen = document.getElementById("result-screen");

    const startBtn = document.getElementById("start-btn");
    const restartBtn = document.getElementById("restart-btn");

    const questionNumberEl = document.getElementById("question-number");
    const questionTextEl = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");

    const resultTitle = document.getElementById("result-title");
    const resultSubtitle = document.getElementById("result-subtitle");
    const resultAvatar = document.getElementById("result-avatar");
    const resultDesc = document.getElementById("result-desc");
    const dimsContainer = document.getElementById("dimensions-container");

    // --- Helpers ---
    function switchScreen(activeScreen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        activeScreen.classList.add('active');
    }

    function renderQuestion() {
        if (currentQuestionIndex >= quizQuestions.length) {
            finishQuiz();
            return;
        }

        const q = quizQuestions[currentQuestionIndex];
        questionNumberEl.textContent = `第 ${currentQuestionIndex + 1} 题`;
        questionTextEl.textContent = q.text;

        optionsContainer.innerHTML = '';
        
        q.options.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'option-btn';
            btn.innerHTML = `<span class="opt-letter">${opt.id}</span> <span>${opt.text}</span>`;
            
            btn.addEventListener('click', () => {
                // Add select animation
                btn.classList.add('selected');
                
                // Record score
                scores[opt.dimension] += opt.weight;
                
                // Advance to next after short delay
                setTimeout(() => {
                    currentQuestionIndex++;
                    renderQuestion();
                }, 400);
            });

            optionsContainer.appendChild(btn);
        });
    }

    function calculateResult() {
        for (let p of personalities) {
            if (p.condition(scores)) return p;
        }
        return defaultPersonality; // Fallback
    }

    function finishQuiz() {
        switchScreen(loadingScreen);
        
        // Simulate loading time
        setTimeout(() => {
            const result = calculateResult();
            renderResult(result);
            switchScreen(resultScreen);
        }, 1500);
    }

    function getLevel(score) {
        if(score >= 4) return "H";
        if(score >= 2) return "M";
        return "L";
    }

    function renderResult(result) {
        resultTitle.textContent = result.type;
        resultSubtitle.textContent = result.subtitle;
        resultAvatar.src = result.avatar;
        resultDesc.textContent = result.description;

        dimsContainer.innerHTML = '';
        
        const dimNames = {
            S1: "自尊自信",
            S2: "自我清晰度",
            Ac1: "动机导向",
            Ac2: "决策风格"
        };

        for (let dim in scores) {
            const score = scores[dim];
            const level = getLevel(score);
            const maxScore = dim === 'S1' ? 6 : (dim === 'S2' ? 4 : 5); // Just mockup logic
            
            const div = document.createElement('div');
            div.className = 'dim-item';
            div.innerHTML = `
                <span class="dim-name">${dim} ${dimNames[dim]}</span>
                <span class="dim-score">${level} / ${score}分</span>
            `;
            dimsContainer.appendChild(div);
        }
    }

    // --- Events ---
    startBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        scores = { S1: 0, S2: 0, Ac1: 0, Ac2: 0 };
        switchScreen(quizScreen);
        renderQuestion();
    });

    restartBtn.addEventListener('click', () => {
        switchScreen(startScreen);
    });

    // --- Init ---
    switchScreen(startScreen);
});
