<script setup>
import { watch } from 'vue';
import { useRouter } from 'vue-router';
import CategoryCard from '../components/CategoryCard.vue';
import { categories } from '../data/categories';
import { quiz, currentBestScores, savePlayerName } from '../store/quiz';

const router = useRouter();

const openGame = (categoryId) => {
  router.push({ name: 'game', params: { category: categoryId } });
};

watch(() => quiz.playerName, (name) => {
  savePlayerName(name);
});
</script>

<template>
  <section class="home">
    <h1>Выбери тест</h1>
    <p class="subtitle">На каждый вопрос 15 секунд, одна подсказка 50/50 за игру</p>

    <input
        v-model="quiz.playerName"
        type="text"
        class="form-control home__name"
        placeholder="Твоё имя"
    >

    <div class="categories">
      <CategoryCard
          v-for="item in categories"
          :key="item.id"
          :category="item"
          :best-score="currentBestScores[item.id] || 0"
          @select="openGame"
      />
    </div>
  </section>
</template>