<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import QuestionCard from '../components/QuestionCard.vue';
import TimerBar from '../components/TimerBar.vue';
import HintButton from '../components/HintButton.vue';
import {
  quiz,
  category,
  currentQuestion,
  totalQuestions,
  startQuiz,
  answerQuestion,
  goToNextQuestion,
  applyHint,
} from '../store/quiz';

const QUESTION_TIME = 20;
const PAUSE_AFTER_ANSWER = 1000;
const TIMEOUT_ANSWER = -1;

const route = useRoute();
const router = useRouter();

const timeLeft = ref(QUESTION_TIME);
let timerId = null;
let pauseId = null;

startQuiz(route.params.category);

const progress = computed(() => (quiz.currentIndex / totalQuestions.value) * 100);
const isHintDisabled = computed(() => quiz.isHintUsed || quiz.selectedIndex !== null);

const stopTimer = () => {
  clearInterval(timerId);
  timerId = null;
};

// обработка ответа игрока
const handleAnswer = (answerIndex) => {
  if (quiz.selectedIndex !== null) {
    return;
  }

  stopTimer();
  answerQuestion(answerIndex);
  pauseId = setTimeout(showNextQuestion, PAUSE_AFTER_ANSWER);
};

const startTimer = () => {
  stopTimer();
  timeLeft.value = QUESTION_TIME;

  timerId = setInterval(() => {
    timeLeft.value -= 1;

    if (timeLeft.value <= 0) {
      handleAnswer(TIMEOUT_ANSWER);
    }
  }, 1000);
};

const showNextQuestion = () => {
  if (goToNextQuestion()) {
    startTimer();
  } else {
    router.push({ name: 'results' });
  }
};

onMounted(startTimer);

onUnmounted(() => {
  stopTimer();
  clearTimeout(pauseId);
});
</script>

<template>
  <section
      v-if="currentQuestion"
      class="game"
  >
    <div class="game__info">
      <span>Вопрос {{ quiz.currentIndex + 1 }} из {{ totalQuestions }}</span>
      <span>{{ category.icon }} {{ category.title }}</span>
    </div>

    <div class="progress game__progress">
      <div
          class="progress-bar"
          :style="{ width: progress + '%' }"
      ></div>
    </div>

    <TimerBar
        :time-left="timeLeft"
        :total-time="QUESTION_TIME"
    />

    <QuestionCard
        :question="currentQuestion"
        :selected-index="quiz.selectedIndex"
        :hidden-answers="quiz.hiddenAnswers"
        @answer="handleAnswer"
    />

    <HintButton
        :is-disabled="isHintDisabled"
        @use="applyHint"
    />
  </section>
</template>