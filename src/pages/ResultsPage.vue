<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import ResultsTable from '../components/ResultsTable.vue';
import { categories } from '../data/categories';
import { quiz, currentBestScores } from '../store/quiz';

const router = useRouter();

const result = computed(() => quiz.lastResult);

const percent = computed(() => (
    result.value ? Math.round((result.value.score / result.value.total) * 100) : 0
));

const message = computed(() => {
  if (percent.value === 100) return 'Идеально! Ты знаешь всё!';
  if (percent.value >= 70) return 'Отличный результат!';
  if (percent.value >= 40) return 'Неплохо, но можно лучше';
  return 'Попробуй ещё раз!';
});

const rows = computed(() => categories.map((item) => ({
  id: item.id,
  icon: item.icon,
  title: item.title,
  total: item.questions.length,
  best: currentBestScores.value[item.id] || 0,
})));

const playAgain = () => {
  router.push({ name: 'game', params: { category: result.value.categoryId } });
};

const goHome = () => {
  router.push({ name: 'home' });
};
</script>

<template>
  <section class="results">
    <div
        v-if="result"
        class="results__card"
    >
      <div class="results__icon">🎉</div>
      <h1>{{ result.playerName || 'Игрок' }}, игра окончена!</h1>
      <p class="results__score">{{ result.score }} из {{ result.total }} ({{ percent }}%)</p>
      <p>{{ message }}</p>
      <p
          v-if="result.isNewRecord"
          class="results__record"
      >
        🏆 Новый рекорд!
      </p>
      <div class="results__buttons">
        <button
            class="btn btn-primary"
            @click="playAgain"
        >
          Играть снова
        </button>
        <button
            class="btn btn-outline-secondary"
            @click="goHome"
        >
          К тестам
        </button>
      </div>
    </div>

    <div
        v-else
        class="results__card"
    >
      <h1>Результатов пока нет</h1>
      <p>Пройди любой тест, и результат появится здесь.</p>
      <button
          class="btn btn-primary"
          @click="goHome"
      >
        К тестам
      </button>
    </div>

    <h2>Рекорды: {{ quiz.playerName || 'Игрок' }}</h2>
    <ResultsTable :rows="rows" />
  </section>
</template>