<script setup lang="ts">
import { computed } from 'vue'
import AtlasProfile from './AtlasProfile.vue'
import AtlasMap from './AtlasMap.vue'
import AtlasHorizon from './AtlasHorizon.vue'

interface Entry {
  title: string
  detail: string
  date?: string
}

const props = defineProps<{
  kind: 'about' | 'journey' | 'think' | 'next'
  data: {
    name: string
    tagline: string
    bio: string
    journey: Entry[]
    thinking: Entry[]
    goals: Entry[]
  }
  step?: number
}>()

const entries = computed(() => props.kind === 'journey' ? props.data.journey : props.data.thinking)
</script>

<template>
  <div class="atlas" :data-atlas="kind">
    <AtlasProfile v-if="kind === 'about'" :name="data.name" :tagline="data.tagline" :bio="data.bio" />
    <AtlasHorizon v-else-if="kind === 'next'" :step="step ?? 0" :goals="data.goals" />
    <AtlasMap v-else :key="kind" :kind="kind" :entries="entries" />
  </div>
</template>

<style scoped>
.atlas {
  --paper: #f7f5ef;
  --ink: #26343c;
  --teal: #086f69;
  --orange: #b45217;
  --atlas-ease: cubic-bezier(.16,.8,.24,1);
  width: 100%;
  height: 100%;
  min-height: 0;
  position: relative;
  color: var(--ink);
}
</style>
