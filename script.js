/**
 * Quiz Droit Notarial - Logique principale
 * Application de quiz pour étudiants M1 Droit Notarial
 */

// ========================================
// État de l'application
// ========================================
const state = {
    currentScreen: 'home',
    selectedCategory: null,
    selectedSubject: null,
    config: {
        questionCount: 10,
        timer: 30,
        shuffle: true
    },
    quiz: {
        questions: [],
        currentIndex: 0,
        score: 0,
        answers: [],
        startTime: null,
        endTime: null,
        timerInterval: null,
        timeRemaining: 0
    },
    stats: {
        totalQuizzes: 0,
        totalCorrect: 0,
        totalQuestions: 0
    }
};

// ========================================
// Éléments DOM
// ========================================
const elements = {
    // Screens
    homeScreen: document.getElementById('homeScreen'),
    configScreen: document.getElementById('configScreen'),
    quizScreen: document.getElementById('quizScreen'),
    resultsScreen: document.getElementById('resultsScreen'),
    reviewScreen: document.getElementById('reviewScreen'),

    // Home
    categoriesGrid: document.getElementById('categoriesGrid'),
    subjectsSection: document.getElementById('subjectsSection'),
    subjectsGrid: document.getElementById('subjectsGrid'),
    categoryTitle: document.getElementById('categoryTitle'),
    backToCategories: document.getElementById('backToCategories'),

    // Config
    configIcon: document.getElementById('configIcon'),
    configTitle: document.getElementById('configTitle'),
    configSubtitle: document.getElementById('configSubtitle'),
    questionCountBtns: document.getElementById('questionCountBtns'),
    timerBtns: document.getElementById('timerBtns'),
    shuffleBtns: document.getElementById('shuffleBtns'),
    startQuizBtn: document.getElementById('startQuizBtn'),
    backToSubjects: document.getElementById('backToSubjects'),

    // Quiz
    questionCounter: document.getElementById('questionCounter'),
    currentScore: document.getElementById('currentScore'),
    progressFill: document.getElementById('progressFill'),
    timerContainer: document.getElementById('timerContainer'),
    timerRing: document.getElementById('timerRing'),
    timerText: document.getElementById('timerText'),
    questionNumber: document.getElementById('questionNumber'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    explanationCard: document.getElementById('explanationCard'),
    explanationIcon: document.getElementById('explanationIcon'),
    explanationText: document.getElementById('explanationText'),
    nextBtn: document.getElementById('nextBtn'),

    // Results
    resultsEmoji: document.getElementById('resultsEmoji'),
    resultsTitle: document.getElementById('resultsTitle'),
    scoreRing: document.getElementById('scoreRing'),
    finalScore: document.getElementById('finalScore'),
    correctCount: document.getElementById('correctCount'),
    incorrectCount: document.getElementById('incorrectCount'),
    totalTime: document.getElementById('totalTime'),
    reviewBtn: document.getElementById('reviewBtn'),
    retryBtn: document.getElementById('retryBtn'),
    homeBtn: document.getElementById('homeBtn'),

    // Review
    reviewList: document.getElementById('reviewList'),
    backToResults: document.getElementById('backToResults'),

    // Header stats
    totalQuizzes: document.getElementById('totalQuizzes'),
    avgScore: document.getElementById('avgScore')
};

// ========================================
// Initialisation
// ========================================
function init() {
    loadStats();
    renderCategories();
    setupEventListeners();
    updateHeaderStats();
}

function loadStats() {
    const savedStats = localStorage.getItem('quizNotarialStats');
    if (savedStats) {
        Object.assign(state.stats, JSON.parse(savedStats));
    }
}

function saveStats() {
    localStorage.setItem('quizNotarialStats', JSON.stringify(state.stats));
}

function updateHeaderStats() {
    elements.totalQuizzes.textContent = state.stats.totalQuizzes;
    const avg = state.stats.totalQuestions > 0
        ? Math.round((state.stats.totalCorrect / state.stats.totalQuestions) * 100)
        : 0;
    elements.avgScore.textContent = `${avg}%`;
}

// ========================================
// Navigation entre écrans
// ========================================
function showScreen(screenName) {
    // Masquer tous les écrans
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));

    // Afficher l'écran demandé
    const targetScreen = document.getElementById(`${screenName}Screen`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        state.currentScreen = screenName;
    }

    // Gestion du scroll body - SUPPRIMÉE pour le nouveau layout Flex Center
    document.body.style.overflow = '';
}

// ========================================
// Rendu des catégories
// ========================================
function renderCategories() {
    elements.categoriesGrid.innerHTML = quizData.categories.map(category => {
        const totalQuestions = category.subjects.reduce((acc, sub) => acc + sub.questions.length, 0);
        const isDisabled = category.subjects.length === 0;

        return `
            <div class="category-card ${isDisabled ? 'disabled' : ''}" 
                 data-category-id="${category.id}"
                 style="--card-color: ${category.color}">
                ${isDisabled ? '<span class="coming-soon">Bientôt</span>' : ''}
                <div class="card-icon">${category.icon}</div>
                <h3 class="card-title">${category.name}</h3>
                <p class="card-description">${category.description}</p>
                <div class="card-meta">
                    <span>📚 ${category.subjects.length} chapitres</span>
                    <span>❓ ${totalQuestions} questions</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderSubjects(category) {
    elements.categoryTitle.textContent = category.name;

    // Option pour toutes les questions de la catégorie
    const allQuestions = category.subjects.reduce((acc, sub) => acc + sub.questions.length, 0);

    let html = `
        <div class="subject-card" data-subject-id="all" style="--card-color: ${category.color}">
            <div class="card-icon">🎯</div>
            <h3 class="card-title">Toutes les questions</h3>
            <p class="card-description">Révision complète de la matière</p>
            <div class="card-meta">
                <span>❓ ${allQuestions} questions</span>
            </div>
        </div>
    `;

    html += category.subjects.map(subject => `
        <div class="subject-card" data-subject-id="${subject.id}" style="--card-color: ${category.color}">
            <div class="card-icon">${subject.icon}</div>
            <h3 class="card-title">${subject.name}</h3>
            <p class="card-description">${subject.description}</p>
            <div class="card-meta">
                <span>❓ ${subject.questions.length} questions</span>
            </div>
        </div>
    `).join('');

    elements.subjectsGrid.innerHTML = html;
}

// ========================================
// Configuration du quiz
// ========================================
function updateConfigUI() {
    const subject = state.selectedSubject;
    const category = state.selectedCategory;

    if (subject === 'all') {
        elements.configIcon.textContent = category.icon;
        elements.configTitle.textContent = category.name;
        elements.configSubtitle.textContent = 'Toutes les questions';
    } else {
        const subjectData = category.subjects.find(s => s.id === subject);
        elements.configIcon.textContent = subjectData.icon;
        elements.configTitle.textContent = subjectData.name;
        elements.configSubtitle.textContent = category.name;
    }
}

function getQuestions() {
    const category = state.selectedCategory;
    let questions = [];

    if (state.selectedSubject === 'all') {
        // Toutes les questions de la catégorie
        category.subjects.forEach(subject => {
            questions = questions.concat(subject.questions.map(q => ({
                ...q,
                subjectName: subject.name
            })));
        });
    } else {
        // Questions du sujet sélectionné
        const subject = category.subjects.find(s => s.id === state.selectedSubject);
        questions = subject.questions.map(q => ({
            ...q,
            subjectName: subject.name
        }));
    }

    // Mélanger si configuré
    if (state.config.shuffle) {
        questions = shuffleArray([...questions]);
    }

    // Mélanger les options de réponse pour chaque question
    questions = questions.map((q, idx) => {
        // Créer des objets temporaires pour suivre la bonne réponse
        const optionsWithIndex = q.options.map((opt, i) => ({
            text: opt,
            isCorrect: i === q.correct
        }));

        // Mélanger les options
        const shuffledOptions = shuffleArray(optionsWithIndex);

        // Debug log (à retirer en prod si trop verbeux, mais utile ici)
        if (idx === 0) {
            console.log("Question 1 Debug (v2.1) - Options:", shuffledOptions.map(o => o.text));
            console.log("Nouvelle position correcte:", shuffledOptions.findIndex(o => o.isCorrect));
        }

        // Reconstruire la question avec les options mélangées
        return {
            ...q,
            options: shuffledOptions.map(o => o.text),
            correct: shuffledOptions.findIndex(o => o.isCorrect)
        };
    });

    // Limiter le nombre de questions
    const count = state.config.questionCount === 'all'
        ? questions.length
        : Math.min(parseInt(state.config.questionCount), questions.length);

    return questions.slice(0, count);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ========================================
// Quiz Logic
// ========================================
function startQuiz() {
    // Réinitialiser l'état du quiz
    state.quiz = {
        questions: getQuestions(),
        currentIndex: 0,
        score: 0,
        answers: [],
        startTime: Date.now(),
        endTime: null,
        timerInterval: null,
        timeRemaining: state.config.timer
    };

    showScreen('quiz');
    showQuestion();
}

function showQuestion() {
    const { questions, currentIndex } = state.quiz;
    const question = questions[currentIndex];

    // Mettre à jour les compteurs
    elements.questionCounter.textContent = `Question ${currentIndex + 1}/${questions.length}`;
    elements.currentScore.textContent = `Score: ${state.quiz.score}`;
    elements.progressFill.style.width = `${((currentIndex) / questions.length) * 100}%`;

    // Afficher la question
    elements.questionNumber.textContent = `Q${currentIndex + 1}`;
    elements.questionText.textContent = question.question;

    // Générer les options
    const letters = ['A', 'B', 'C', 'D'];
    elements.optionsContainer.innerHTML = question.options.map((option, index) => `
        <div class="option-card" data-index="${index}">
            <span class="option-letter">${letters[index]}</span>
            <span class="option-text">${option}</span>
            <span class="option-icon"></span>
        </div>
    `).join('');

    // Masquer l'explication et le bouton suivant
    elements.explanationCard.classList.add('hidden');
    elements.nextBtn.classList.add('hidden');

    // Démarrer le timer si configuré
    if (state.config.timer > 0) {
        startTimer();
    } else {
        elements.timerContainer.classList.add('hidden');
    }
}

function startTimer() {
    state.quiz.timeRemaining = state.config.timer;
    elements.timerContainer.classList.remove('hidden');
    updateTimerDisplay();

    // Réinitialiser le cercle du timer
    elements.timerRing.style.strokeDashoffset = 0;
    elements.timerRing.classList.remove('warning', 'danger');

    state.quiz.timerInterval = setInterval(() => {
        state.quiz.timeRemaining--;
        updateTimerDisplay();

        // Animer le cercle
        const progress = 1 - (state.quiz.timeRemaining / state.config.timer);
        elements.timerRing.style.strokeDashoffset = 283 * progress;

        // Changer la couleur en fonction du temps restant
        if (state.quiz.timeRemaining <= 5) {
            elements.timerRing.classList.add('danger');
            elements.timerRing.classList.remove('warning');
        } else if (state.quiz.timeRemaining <= 10) {
            elements.timerRing.classList.add('warning');
        }

        if (state.quiz.timeRemaining <= 0) {
            clearInterval(state.quiz.timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerDisplay() {
    elements.timerText.textContent = state.quiz.timeRemaining;
}

function stopTimer() {
    if (state.quiz.timerInterval) {
        clearInterval(state.quiz.timerInterval);
        state.quiz.timerInterval = null;
    }
}

function handleTimeout() {
    // Enregistrer comme réponse incorrecte
    const question = state.quiz.questions[state.quiz.currentIndex];
    state.quiz.answers.push({
        questionIndex: state.quiz.currentIndex,
        selectedIndex: -1,
        correctIndex: question.correct,
        isCorrect: false,
        timedOut: true
    });

    // Afficher la bonne réponse
    showAnswer(-1, question.correct);
}

function selectAnswer(selectedIndex) {
    stopTimer();

    const question = state.quiz.questions[state.quiz.currentIndex];
    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        state.quiz.score++;
    }

    // Enregistrer la réponse
    state.quiz.answers.push({
        questionIndex: state.quiz.currentIndex,
        selectedIndex,
        correctIndex: question.correct,
        isCorrect
    });

    showAnswer(selectedIndex, question.correct);
}

function showAnswer(selectedIndex, correctIndex) {
    const question = state.quiz.questions[state.quiz.currentIndex];
    const optionCards = elements.optionsContainer.querySelectorAll('.option-card');

    // Désactiver toutes les options
    optionCards.forEach((card, index) => {
        card.classList.add('disabled');

        if (index === correctIndex) {
            card.classList.add('correct');
            card.querySelector('.option-icon').textContent = '✓';
        } else if (index === selectedIndex && selectedIndex !== correctIndex) {
            card.classList.add('incorrect');
            card.querySelector('.option-icon').textContent = '✗';
        }
    });

    // Afficher l'explication
    elements.explanationCard.classList.remove('hidden');
    elements.explanationIcon.textContent = selectedIndex === correctIndex ? '✅' : '💡';
    elements.explanationText.textContent = question.explanation;

    // Mettre à jour le score
    elements.currentScore.textContent = `Score: ${state.quiz.score}`;

    // Afficher le bouton suivant
    elements.nextBtn.classList.remove('hidden');
    elements.nextBtn.querySelector('span:first-child').textContent =
        state.quiz.currentIndex < state.quiz.questions.length - 1
            ? 'Question suivante'
            : 'Voir les résultats';
}

function nextQuestion() {
    state.quiz.currentIndex++;

    if (state.quiz.currentIndex < state.quiz.questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    stopTimer();
    state.quiz.endTime = Date.now();

    // Mettre à jour les statistiques
    state.stats.totalQuizzes++;
    state.stats.totalCorrect += state.quiz.score;
    state.stats.totalQuestions += state.quiz.questions.length;
    saveStats();
    updateHeaderStats();

    showResults();
}

// ========================================
// Résultats
// ========================================
function showResults() {
    showScreen('results');

    const { score, questions, startTime, endTime } = state.quiz;
    const percentage = Math.round((score / questions.length) * 100);

    // Emoji et titre selon le score
    let emoji, title;
    if (percentage >= 90) {
        emoji = '🏆';
        title = 'Excellent !';
    } else if (percentage >= 70) {
        emoji = '🎉';
        title = 'Très bien !';
    } else if (percentage >= 50) {
        emoji = '👍';
        title = 'Pas mal !';
    } else {
        emoji = '📚';
        title = 'À réviser...';
    }

    elements.resultsEmoji.textContent = emoji;
    elements.resultsTitle.textContent = title;

    // Score animé
    elements.finalScore.textContent = '0';
    setTimeout(() => {
        animateNumber(elements.finalScore, 0, percentage, 1000);

        // Animer le cercle
        const circumference = 339.292;
        const offset = circumference - (percentage / 100) * circumference;
        elements.scoreRing.style.strokeDashoffset = offset;
    }, 100);

    // Stats
    elements.correctCount.textContent = score;
    elements.incorrectCount.textContent = questions.length - score;

    // Temps
    const duration = Math.round((endTime - startTime) / 1000);
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    elements.totalTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * easeOut);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// Révision des réponses
// ========================================
function showReview() {
    showScreen('review');

    const letters = ['A', 'B', 'C', 'D'];

    elements.reviewList.innerHTML = state.quiz.answers.map((answer, index) => {
        const question = state.quiz.questions[answer.questionIndex];

        let answersHtml = '';
        if (!answer.isCorrect) {
            if (answer.timedOut) {
                answersHtml += `<div class="review-answer user-answer">⏱️ Temps écoulé</div>`;
            } else {
                answersHtml += `<div class="review-answer user-answer">❌ Votre réponse: ${letters[answer.selectedIndex]}. ${question.options[answer.selectedIndex]}</div>`;
            }
        }
        answersHtml += `<div class="review-answer ${answer.isCorrect ? 'user-correct' : 'correct'}">✅ Bonne réponse: ${letters[answer.correctIndex]}. ${question.options[answer.correctIndex]}</div>`;

        return `
            <div class="review-item ${answer.isCorrect ? '' : 'incorrect'}">
                <div class="review-question">
                    <span class="review-number">Q${index + 1}.</span>
                    <span>${question.question}</span>
                </div>
                <div class="review-answers">
                    ${answersHtml}
                </div>
                <div class="review-explanation">
                    💡 ${question.explanation}
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// Event Listeners
// ========================================
function setupEventListeners() {
    // Sélection de catégorie
    elements.categoriesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (card && !card.classList.contains('disabled')) {
            const categoryId = card.dataset.categoryId;
            state.selectedCategory = quizData.categories.find(c => c.id === categoryId);
            renderSubjects(state.selectedCategory);
            elements.subjectsSection.classList.remove('hidden');
            document.querySelector('.categories-section').classList.add('hidden');
        }
    });

    // Retour aux catégories
    elements.backToCategories.addEventListener('click', () => {
        elements.subjectsSection.classList.add('hidden');
        document.querySelector('.categories-section').classList.remove('hidden');
        state.selectedCategory = null;
    });

    // Sélection de sujet
    elements.subjectsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.subject-card');
        if (card) {
            state.selectedSubject = card.dataset.subjectId;
            updateConfigUI();
            showScreen('config');
        }
    });

    // Retour aux sujets
    elements.backToSubjects.addEventListener('click', () => {
        showScreen('home');
    });

    // Boutons de configuration
    setupConfigButtons(elements.questionCountBtns, (value) => {
        state.config.questionCount = value;
    });

    setupConfigButtons(elements.timerBtns, (value) => {
        state.config.timer = parseInt(value);
    });

    setupConfigButtons(elements.shuffleBtns, (value) => {
        state.config.shuffle = value === 'true';
    });

    // Démarrer le quiz
    elements.startQuizBtn.addEventListener('click', startQuiz);

    // Sélection de réponse
    elements.optionsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.option-card');
        if (card && !card.classList.contains('disabled')) {
            selectAnswer(parseInt(card.dataset.index));
        }
    });

    // Question suivante
    elements.nextBtn.addEventListener('click', nextQuestion);

    // Actions des résultats
    elements.reviewBtn.addEventListener('click', showReview);
    elements.retryBtn.addEventListener('click', startQuiz);
    elements.homeBtn.addEventListener('click', () => {
        showScreen('home');
        elements.subjectsSection.classList.add('hidden');
        document.querySelector('.categories-section').classList.remove('hidden');
    });

    // Retour aux résultats depuis la révision
    elements.backToResults.addEventListener('click', () => showScreen('results'));

    // Raccourcis clavier
    document.addEventListener('keydown', handleKeyboard);
}

function setupConfigButtons(container, callback) {
    container.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn')) {
            container.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            callback(e.target.dataset.value);
        }
    });
}

function handleKeyboard(e) {
    // Ne pas traiter si on est sur un input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (state.currentScreen === 'quiz') {
        const optionCards = elements.optionsContainer.querySelectorAll('.option-card:not(.disabled)');

        // 1, 2, 3, 4 ou A, B, C, D pour sélectionner
        const keyMap = {
            '1': 0, 'a': 0, 'A': 0,
            '2': 1, 'b': 1, 'B': 1,
            '3': 2, 'c': 2, 'C': 2,
            '4': 3, 'd': 3, 'D': 3
        };

        if (keyMap.hasOwnProperty(e.key) && optionCards.length > 0) {
            const index = keyMap[e.key];
            if (index < optionCards.length) {
                selectAnswer(index);
            }
        }

        // Entrée ou Espace pour question suivante
        if ((e.key === 'Enter' || e.key === ' ') && !elements.nextBtn.classList.contains('hidden')) {
            e.preventDefault();
            nextQuestion();
        }
    }
}

// ========================================
// Lancement
// ========================================
document.addEventListener('DOMContentLoaded', init);
