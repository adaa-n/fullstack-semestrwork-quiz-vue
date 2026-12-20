<script setup>
defineProps({
  isDisabled: { type: Boolean, default: false },
});

defineEmits(['use']);
</script>

<template>
  <button
      class="btn btn-outline-primary hint-button"
      :disabled="isDisabled"
      @click="$emit('use')"
  >
    💡 50/50
  </button>
</template>