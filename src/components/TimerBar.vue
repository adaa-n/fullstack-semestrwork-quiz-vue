<script setup>
import { computed } from 'vue';

const DANGER_SECONDS = 5;

const props = defineProps({
  timeLeft: { type: Number, required: true },
  totalTime: { type: Number, required: true },
});

const percent = computed(() => (props.timeLeft / props.totalTime) * 100);
const isDanger = computed(() => props.timeLeft <= DANGER_SECONDS);
</script>

<template>
  <div class="timer">
    <div class="timer__track">
      <div
          class="timer__fill"
          :class="{ 'timer__fill--danger': isDanger }"
          :style="{ width: percent + '%' }"
      ></div>
    </div>
    <span class="timer__text">{{ timeLeft }} с</span>
  </div>
</template>