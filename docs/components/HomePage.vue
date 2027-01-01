<script setup lang="ts">
import { computed } from 'vue';
import { APP_NAMES, entryLabel } from './changelog.js';
import { prefixOf } from '../i18n/locales.js';

interface RecentUpdate {
  kind: 'app' | 'server';
  key: string;
  slug?: string;
  name?: string;
  apps: string[];
  version?: string;
  date: string;
  summary: string;
}

const props = defineProps<{
  locale: string;
  data: {
    t: Record<string, string>;
    changelogT: Record<string, string>;
    apps: { slug: string; description: string; platforms: string[] }[];
    recentUpdates: RecentUpdate[];
  };
}>();

const ossParts = computed(() => props.data.t.ossText.split('{link}'));
const nameOf = (slug: string) => APP_NAMES[slug] || slug;
const updateHref = (e: RecentUpdate) =>
  e.kind === 'app' && e.slug
    ? `${prefixOf(props.locale)}/apps/${e.slug}#whats-new`
    : `${prefixOf(props.locale)}/updates`;
const updateIcon = (e: RecentUpdate) => {
  const slug = e.slug || (e.apps?.length === 1 ? e.apps[0] : '');
  return slug ? `/img/apps/${slug}/icon.png` : '/favicon.svg';
};
const updateTitle = (e: RecentUpdate) =>
  e.kind === 'server'
    ? (e.apps?.length ? e.apps.map(nameOf).join(' · ') : 'Prima Aestate')
    : (e.name || nameOf(e.slug || ''));
</script>

<template>
  <div class="home-page">
    <h1>Prima Aestate</h1>
    <p>{{ data.t.tagline }}</p>
    <h2 id="apps">{{ data.t.appsHeading }}<a class="header-anchor" href="#apps" aria-hidden="true">&#8203;</a></h2>
    <div class="app-grid">
      <a v-for="a in data.apps" :key="a.slug" class="app-card" :href="`${prefixOf(locale)}/apps/${a.slug}`">
        <img :src="`/img/apps/${a.slug}/icon.png`" alt="" width="64" height="64" decoding="async" />
        <div class="app-card-body">
          <strong>{{ APP_NAMES[a.slug] }}</strong>
          <span class="app-desc">{{ a.description }}</span>
          <div v-if="a.platforms?.length" class="app-tags">
            <span v-for="p in a.platforms" :key="p" class="app-tag">{{ p }}</span>
          </div>
        </div>
      </a>
    </div>

    <template v-if="data.recentUpdates?.length">
      <div class="home-section-head">
        <h2 id="updates">{{ data.t.updatesHeading }}<a class="header-anchor" href="#updates" aria-hidden="true">&#8203;</a></h2>
        <a class="home-more-link" :href="`${prefixOf(locale)}/updates`">{{ data.t.allUpdates }}</a>
      </div>
      <div class="home-updates">
        <a v-for="e in data.recentUpdates" :key="(e.slug || 'server') + e.key" class="home-update-item" :href="updateHref(e)">
          <img
            class="home-update-icon"
            :src="updateIcon(e)"
            alt=""
            width="32"
            height="32"
            loading="lazy"
            decoding="async"
          />
          <div class="home-update-body">
            <div class="home-update-meta">
              <strong>{{ updateTitle(e) }}</strong>
              <span class="home-update-ver">{{ entryLabel(e, data.changelogT) }}</span>
              <span class="home-update-date">{{ e.date }}</span>
            </div>
            <p v-if="e.summary" class="home-update-summary">{{ e.summary }}</p>
          </div>
        </a>
      </div>
    </template>

    <p class="oss-link">{{ ossParts[0] }}<a href="https://yujinpan.github.io/#vue-components" target="_blank" rel="noopener">{{ data.t.ossLink }}</a>{{ ossParts[1] ?? '' }}</p>
  </div>
</template>
