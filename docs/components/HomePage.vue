<script setup lang="ts">
import { APP_NAMES } from './changelog.js';
import { prefixOf } from '../i18n/locales.js';

defineProps<{ locale: string; data: { t: Record<string, string>; apps: { slug: string; description: string }[] } }>();
</script>

<template>
  <div>
    <h1>Prima Aestate</h1>
    <p>{{ data.t.tagline }}</p>
    <h2 id="apps">{{ data.t.appsHeading }}<a class="header-anchor" href="#apps" aria-hidden="true">&#8203;</a></h2>
    <div class="app-grid">
      <a v-for="a in data.apps" :key="a.slug" class="app-card" :href="`${prefixOf(locale)}/apps/${a.slug}`">
        <img :src="`/img/apps/${a.slug}/icon.png`" :alt="APP_NAMES[a.slug]" />
        <div><strong>{{ APP_NAMES[a.slug] }}</strong><span>{{ a.description }}</span></div>
      </a>
    </div>
    <p class="oss-link">{{ data.t.ossPrefix }} <a href="https://yujinpan.github.io/#vue-components" target="_blank" rel="noopener">{{ data.t.ossLink }}</a>.</p>
  </div>
</template>
