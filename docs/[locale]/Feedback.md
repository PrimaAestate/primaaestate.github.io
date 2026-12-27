---
aside: false
---

<script setup>
import { useData } from 'vitepress';
import Feedback from '../components/Feedback.vue';
const { params } = useData();
</script>

<Feedback :key="params.locale" :locale="params.locale" :t="params.data.t" />
