<script setup>
import { useData } from 'vitepress';
import AppPage from '../../components/AppPage.vue';
const { params } = useData();
</script>

<AppPage :key="params.locale + params.app" :slug="params.app" :data="params.data" />
