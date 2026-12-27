---
aside: false
---

<script setup>
import { useData } from 'vitepress';
import Updates from '../components/Updates.vue';
const { params } = useData();
</script>

<Updates :key="params.locale" :locale="params.locale" :data="params.data" />
