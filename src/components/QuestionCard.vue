<script setup>
import { computed } from 'vue';

// позволяет получать данные от родителя
const props = defineProps({
  question: { type: Object, required: true },
  selectedIndex: { type: Number, default: null },
  hiddenAnswers: { type: Array, default: () => [] },
});
//отправляет данные родителю
defineEmits(['answer']);

const isAnswered = computed(() => props.selectedIndex !== null);

// определяет, какие css-классы нужно добавить кнопке ответа (зеленый/красный)
const getAnswerClass = (index) => ({
  'answer-button--correct': isAnswered.value && index === props.question.correctIndex,
  'answer-button--wrong': index === props.selectedIndex && index !== props.question.correctIndex,
});
</script>

<template>
  <div class="question-card">
    <h2>{{ question.text }}</h2>
    <div class="answers">
      <template
          v-for="(answer, index) in question.answers"
          :key="answer"
      >
        <button
            v-if="!hiddenAnswers.includes(index)"
            class="btn answer-button"
            :class="getAnswerClass(index)"
            :disabled="isAnswered"
            @click="$emit('answer', index)"
        >
          {{ answer }}
        </button>
      </template>
    </div>
  </div>
</template>