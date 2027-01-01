---
aside: false
---

<script setup>
import { useData } from 'vitepress';
import HomePage from '../components/HomePage.vue';
const { params } = useData();
</script>

<HomePage :key="params.locale" :locale="params.locale" :data="params.data" />
