<script setup>
defineProps({
  rows: { type: Array, required: true },
});
</script>

<template>
  <table class="results-table">
    <thead>
    <tr>
      <th>Тест</th>
      <th>Рекорд</th>
    </tr>
    </thead>
    <tbody>
    <tr
        v-for="row in rows"
        :key="row.id"
    >
      <td>{{ row.icon }} {{ row.title }}</td>
      <td>{{ row.best > 0 ? `${row.best} из ${row.total}` : '—' }}</td>
    </tr>
    </tbody>
  </table>
</template>