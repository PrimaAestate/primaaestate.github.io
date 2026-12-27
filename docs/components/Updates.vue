<script setup lang="ts">
import { ref, computed } from 'vue';
import { APP_NAMES, entryLabel, entryMeta, entryNotes, entryNotesWithExtras } from './changelog.js';
import { format, prefixOf } from '../i18n/locales.js';

const props = defineProps<{ locale: string; data: { t: Record<string, string>; changelogT: any; feed: any[] } }>();
const all = props.data.feed;
const shown = ref(30);
const items = computed(() => all.slice(0, shown.value));
const nameOf = (slug: string) => APP_NAMES[slug] || slug;
const appLink = (slug: string) => `${prefixOf(props.locale)}/apps/${slug}`;
const notesOf = (e: any) => (e.kind === 'server' ? entryNotesWithExtras(e) : entryNotes(e, undefined, props.data.changelogT));
</script>

<template>
  <div class="updates">
    <h1>{{ data.t.title }}</h1>
    <p>{{ data.t.intro }}</p>
    <div v-for="e in items" :key="(e.slug || 'server') + e.key" class="up-entry">
      <div class="up-apps">
        <a v-for="slug in e.apps" :key="slug" :href="appLink(slug)" class="up-app">
          <img :src="`/img/apps/${slug}/icon.png`" :alt="nameOf(slug)" />
        </a>
      </div>
      <div class="up-body">
        <div class="up-head">
          <template v-if="e.kind === 'server'">
            <a v-for="slug in e.apps" :key="slug" :href="appLink(slug)"><strong>{{ nameOf(slug) }}</strong></a>
          </template>
          <a v-else :href="appLink(e.slug)"><strong>{{ e.name }}</strong></a>
          <span class="up-ver">{{ entryLabel(e, data.changelogT) }}</span>
          <span class="up-meta">{{ entryMeta(e) }}</span>
        </div>
        <div v-if="notesOf(e)" class="up-notes">{{ notesOf(e) }}</div>
      </div>
    </div>
    <button v-if="shown < all.length" class="up-more" @click="shown += 30">
      {{ format(data.t.loadMore, { count: all.length - shown }) }}
    </button>
  </div>
</template>

<style scoped>
.up-entry { display: flex; gap: 14px; padding: 16px 0; border-bottom: 1px solid var(--vp-c-divider); }
.up-apps { display: flex; flex-direction: column; gap: 6px; flex: 0 0 auto; width: 48px; }
.up-app img { width: 48px; height: 48px; border-radius: 11px; display: block; }
.up-body { flex: 1; min-width: 0; }
.up-head { display: flex; flex-wrap: wrap; gap: 8px 10px; align-items: baseline; }
.up-head a { text-decoration: none; color: inherit; }
.up-ver { font-weight: 600; color: var(--vp-c-brand-1); }
.up-meta { font-size: 13px; color: var(--vp-c-text-2); }
.up-notes { white-space: pre-line; font-size: 14px; line-height: 1.6; color: var(--vp-c-text-2); margin-top: 4px; }
.up-more { margin: 20px auto; display: block; padding: 8px 18px; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.up-more:hover { border-color: var(--vp-c-brand-1); }
</style>
