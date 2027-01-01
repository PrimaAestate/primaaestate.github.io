<script setup lang="ts">
import { computed } from 'vue';
import Changelog from './Changelog.vue';
import { APP_NAMES } from './changelog.js';
import { format } from '../i18n/locales.js';
import { APP_STORE_IDS } from './appStore.js';

const props = defineProps<{ slug: string; data: any }>();
const name = computed(() => APP_NAMES[props.slug]);
const storeUrl = computed(() => `https://apps.apple.com/us/app/${props.slug}/id${APP_STORE_IDS[props.slug]}`);
const shotAlt = (caption: string, i: number) =>
  caption
    ? format(props.data.t.shotAlt, { name: name.value, caption })
    : format(props.data.t.shotAltNumbered, { name: name.value, n: i + 1 });
</script>

<template>
  <div>
    <div class="app-hero">
      <img class="app-icon" :src="`/img/apps/${slug}/icon.png`" :alt="format(data.t.iconAlt, { name })" width="120" height="120" decoding="async" />
      <div>
        <h1>{{ name }}</h1>
        <p class="app-pitch">{{ data.app.description }}</p>
        <a class="app-store-btn" :href="storeUrl" target="_blank" rel="noopener">{{ data.t.download }}</a>
      </div>
    </div>

    <h2 id="features">{{ data.t.features }}<a class="header-anchor" href="#features" aria-hidden="true">&#8203;</a></h2>
    <ul>
      <li v-for="f in data.app.features" :key="f">{{ f }}</li>
    </ul>

    <h2 id="screenshots">{{ data.t.screenshots }}<a class="header-anchor" href="#screenshots" aria-hidden="true">&#8203;</a></h2>
    <div class="app-shots">
      <img v-for="(caption, i) in data.app.shots" :key="i" :src="`/img/apps/${slug}/shot-${i + 1}.jpg`" :alt="shotAlt(caption, i)" loading="lazy" />
    </div>

    <h2 id="whats-new">{{ data.t.whatsNew }}<a class="header-anchor" href="#whats-new" aria-hidden="true">&#8203;</a></h2>
    <Changelog :items="data.items" :server-items="data.serverItems" :labels="data.changelogT" />
  </div>
</template>
