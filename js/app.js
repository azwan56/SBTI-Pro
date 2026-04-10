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
    const saveBtn = document.getElementById("save-btn");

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
        if (currentQuestionIndex >= window.quizQuestions.length) {
            finishQuiz();
            return;
        }

        const q = window.quizQuestions[currentQuestionIndex];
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

    // Helper to pick exactly limit number of questions randomly
    function shuffleAndSlice(arr, limit) {
        let shuffled = [...arr].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, limit);
    }

    startBtn.addEventListener('click', () => {
        // Run Stratified Random Sampling: S1(3), S2(2), Ac1(2), Ac2(3) -> 10 total
        window.quizQuestions = [
            ...shuffleAndSlice(questionPool.S1, 3),
            ...shuffleAndSlice(questionPool.S2, 2),
            ...shuffleAndSlice(questionPool.Ac1, 2),
            ...shuffleAndSlice(questionPool.Ac2, 3)
        ];
        // Shuffle the whole 10 questions so the order is random
        window.quizQuestions.sort(() => 0.5 - Math.random());

        currentQuestionIndex = 0;
        scores = { S1: 0, S2: 0, Ac1: 0, Ac2: 0 };
        switchScreen(quizScreen);
        renderQuestion();
    });

    restartBtn.addEventListener('click', () => {
        switchScreen(startScreen);
    });

    saveBtn.addEventListener('click', () => {
        const originalText = saveBtn.innerText;
        saveBtn.innerText = '正在生成截图...';
        saveBtn.disabled = true;
        
        if (typeof html2canvas === 'undefined') {
            alert('截图引擎加载失败，请检查网络');
            saveBtn.innerText = originalText;
            saveBtn.disabled = false;
            return;
        }

        html2canvas(document.getElementById('capture-area'), {
            scale: 2, 
            useCORS: true, 
            backgroundColor: '#f5f7fa'
        }).then(canvas => {
            const imgUrl = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = imgUrl;
            a.download = `SBTI_Pro_${resultTitle.textContent}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            
            saveBtn.innerText = originalText;
            saveBtn.disabled = false;
        }).catch(err => {
            console.error(err);
            alert('抱歉，截图保存失败');
            saveBtn.innerText = originalText;
            saveBtn.disabled = false;
        });
    });

    // --- Init ---
    switchScreen(startScreen);
});
