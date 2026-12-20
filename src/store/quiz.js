import { computed, reactive } from 'vue';
import { categories } from '../data/categories';

// ключи, под которыми данные лежат в LocalStorage
const BEST_SCORES_KEY = 'quizBestScores';
const PLAYER_NAME_KEY = 'quizPlayerName';

// из имени делаем ключ. префикс "p:" нужен, чтобы не было "__proto__"
const getPlayerKey = (name) => 'p:' + name.trim().toLowerCase();

// пример: { 'p:аня': { 'cinema': 7, 'mind-blown': 5 } }
const loadBestScores = () => {
    const saved = localStorage.getItem(BEST_SCORES_KEY);
    return saved ? JSON.parse(saved) : {};
};

// общее состояние игры
export const quiz = reactive({
    categoryId: null,
    currentIndex: 0,
    score: 0,
    selectedIndex: null, // null — ответа ещё нет, -1 — время вышло
    hiddenAnswers: [],   // индексы ответов, скрытых подсказкой
    isHintUsed: false,
    lastResult: null,
    bestScores: loadBestScores(),
    playerName: localStorage.getItem(PLAYER_NAME_KEY) || '',
});

// рекорды игрока, чьё имя сейчас введено
export const currentBestScores = computed(() => {
    return quiz.bestScores[getPlayerKey(quiz.playerName)] || {};
});

// выбранная категория
export const category = computed(() => {
    return categories.find((item) => item.id === quiz.categoryId);
});

export const totalQuestions = computed(() => {
    return category.value ? category.value.questions.length : 0;
});

export const currentQuestion = computed(() => {
    return category.value ? category.value.questions[quiz.currentIndex] : null;
});

// ФУНКЦИИ ИГРЫ

// начать игру заново
export const startQuiz = (categoryId) => {
    quiz.categoryId = categoryId;
    quiz.currentIndex = 0;
    quiz.score = 0;
    quiz.selectedIndex = null;
    quiz.hiddenAnswers = [];
    quiz.isHintUsed = false;
};

// игрок выбрал ответ
export const answerQuestion = (answerIndex) => {
    if (quiz.selectedIndex !== null) {
        return; // на этот вопрос уже ответили
    }
    quiz.selectedIndex = answerIndex;
    if (answerIndex === currentQuestion.value.correctIndex) {
        quiz.score++;
    }
};

// подсказка 50/50
export const applyHint = () => {
    if (quiz.isHintUsed || quiz.selectedIndex !== null) {
        return;
    }
    const { answers, correctIndex } = currentQuestion.value;
    const wrongIndexes = [];
    for (let i = 0; i < answers.length; i++) {
        if (i !== correctIndex) {
            wrongIndexes.push(i);
        }
    }
    // перемешиваем неправильные и берём первые два, чтобы скрыть
    wrongIndexes.sort(() => Math.random() - 0.5);
    quiz.hiddenAnswers = wrongIndexes.slice(0, 2);
    quiz.isHintUsed = true;
};

// игра закончилась: сохраняем результат и, если надо, рекорд
const finishQuiz = () => {
    const playerKey = getPlayerKey(quiz.playerName);
    const playerScores = quiz.bestScores[playerKey] || {};
    const previousBest = playerScores[quiz.categoryId] || 0;
    const isNewRecord = quiz.score > previousBest;

    quiz.lastResult = {
        playerName: quiz.playerName,
        categoryId: quiz.categoryId,
        score: quiz.score,
        total: totalQuestions.value,
        isNewRecord: isNewRecord,
    };

    if (isNewRecord) {
        playerScores[quiz.categoryId] = quiz.score;
        quiz.bestScores[playerKey] = playerScores;
        localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(quiz.bestScores));
    }
};

// true — есть следующий вопрос, false — игра закончилась
export const goToNextQuestion = () => {
    quiz.selectedIndex = null;
    quiz.hiddenAnswers = [];

    if (quiz.currentIndex + 1 < totalQuestions.value) {
        quiz.currentIndex++;
        return true;
    }

    finishQuiz();
    return false;
};

export const savePlayerName = (name) => {
    localStorage.setItem(PLAYER_NAME_KEY, name);
};