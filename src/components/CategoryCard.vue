<script setup>
defineProps({
  category: { type: Object, required: true },
  bestScore: { type: Number, default: 0 },
});

defineEmits(['select']);
</script>

<template>
  <div class="category-card">
    <div class="category-card__icon">{{ category.icon }}</div>
    <h3>{{ category.title }}</h3>
    <p class="category-card__description">{{ category.description }}</p>
    <p class="category-card__meta">Вопросов: {{ category.questions.length }}</p>
    <p v-if="bestScore > 0" class="category-card__best">
      🏆 Рекорд: {{ bestScore }} из {{ category.questions.length }}
    </p>
    <button
        class="btn btn-primary"
        @click="$emit('select', category.id)"
    >
      Начать
    </button>
  </div>
</template>