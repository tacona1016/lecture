<script setup lang="ts">
import { computed } from 'vue'
import { introUnlocked } from '../lib/intro-access-state'
import { useIsSlideActive, useSlideContext } from '@slidev/client'
import { usePreferredReducedMotion } from '@vueuse/core'
import { scenes, type SceneKind } from '../content/scenes'
import personal from '../content/intro-data.json'
import PersonalHero from './PersonalHero.vue'
import PersonalContext from './PersonalContext.vue'
import PersonalTimeline from './PersonalTimeline.vue'
import InterestNetwork from './InterestNetwork.vue'
import PhilosophySplit from './PhilosophySplit.vue'
import FrameCollection from './FrameCollection.vue'

const props = defineProps<{ kind: SceneKind }>()
const { $nav, $clicks, $renderContext } = useSlideContext()
const active = useIsSlideActive()
const reduced = usePreferredReducedMotion()
const live = computed(() => ['slide', 'presenter'].includes($renderContext.value))
// Slidev retains preloaded slide instances. Local interactions mount only for
// the active slide, while overview/print receive a still composition.
const mounted = computed(() => introUnlocked.value && (!live.value || active.value))
const animate = computed(() => live.value && active.value && reduced.value !== 'reduce')
const index = computed(() => scenes.findIndex(scene => scene.kind === props.kind))
const title = computed(() => scenes[index.value].title)
const bookend = computed(() => props.kind === 'opening' || props.kind === 'closing')
const twoDigits = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <section v-if="mounted" class="cinema" :class="{ bookend }" :data-scene="kind"
    :data-live="animate" :data-static="!live">
    <header class="frame-head">
      <svg width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
        <path d="M1 14 9 4h8L9 14zM12 16l8-10h7l-8 10z" fill="currentColor"/>
      </svg>
      <span class="head-rule"></span>
      <span class="frame-count" :aria-label="'장면 ' + (index + 1) + ' / 9'">{{ twoDigits(index + 1) }} <i>/</i> 09</span>
    </header>
    <PersonalHero v-if="bookend" :name="personal.name" :photo="personal.profilePhoto"
      :closing="kind === 'closing'" :closing-message="personal.closingMessage" />
    <template v-else>
      <h1 class="scene-title">{{ title }}</h1>
      <div class="visual-field">
        <PersonalContext v-if="kind === 'context'" :birth-place="personal.birthPlace"
          :current-residence="personal.currentResidence" :family-summary="personal.familySummary" />
        <PersonalTimeline v-else-if="kind === 'life'" kind="life"
          :items="personal.lifeTimeline" :current-age="personal.age" />
        <PersonalTimeline v-else-if="kind === 'career'" kind="career"
          :items="personal.careerTimeline" :current-age="personal.age" />
        <FrameCollection v-else-if="kind === 'hobbies'" kind="practice" :items="personal.hobbies" />
        <InterestNetwork v-else-if="kind === 'interests'" :items="personal.interests" />
        <PhilosophySplit v-else-if="kind === 'philosophy'" :items="personal.philosophy" :step="$clicks" />
        <FrameCollection v-else-if="kind === 'family'" kind="beyond" :items="personal.familyPhotos" />
      </div>
    </template>
    <footer class="frame-foot">
      <nav aria-label="장면 바로 이동" class="cut-index">
        <button v-for="(scene, i) in scenes" :key="scene.kind" type="button"
          :aria-label="twoDigits(i + 1) + ' ' + scene.title" :title="scene.title"
          :aria-current="i === index ? 'step' : undefined"
          @click.stop="$nav.go(i + 1)" @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>
          <span v-if="animate && i === index" v-motion :initial="{ scaleX: 0.15 }"
            :enter="{ scaleX: 1, transition: { type: 'tween', duration: 420 } }"></span>
          <span v-else></span>
        </button>
      </nav>
      <button type="button" class="next-cut" @click.stop="index === 8 ? $nav.go(1) : $nav.next()"
        @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>
        {{ index === 8 ? '처음으로' : (kind === 'philosophy' && $clicks < 1 ? '다음 키워드' : scenes[index+1].title) }}
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true"><path d="M1 6.5h24m-6-5 6 5-6 5" stroke="currentColor" stroke-width="1.5"/></svg>
      </button>
    </footer>
  </section>
</template>
