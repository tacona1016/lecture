<script setup>
defineProps({
  mode: { type: String, default: 'predict' },
  step: { type: Number, default: 0 },
})
</script>
<template>
  <section class="learning-prompt" :aria-label="mode === 'challenge' ? 'Challenge goal' : 'Predict before exploring'">
    <div class="learning-question"><span class="activity-label">{{ mode === 'challenge' ? 'CHALLENGE' : 'PREDICT' }}</span><div><slot /></div></div>
    <div v-click="1" class="learning-answer" :aria-hidden="step < 1"><slot name="answer" /></div>
  </section>
</template>
