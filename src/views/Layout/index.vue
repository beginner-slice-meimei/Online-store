<template>
  <!-- 二级路由出口 --> 
   <LayoutFixed />
   <LayoutNav />
   <LayoutHeader />
   <router-view />
   <LayoutFooter />

</template>

<script setup>
  import LayoutFixed from './components/LayoutFixed.vue';
  import LayoutNav from './components/LayoutNav.vue'
  import LayoutHeader from './components/LayoutHeader.vue';
  import LayoutFooter from './components/LayoutFooter.vue';

  // 触发获取导航列表数据的方法action
  import {useCategoryStore} from '@/stores/category'
  import { onMounted } from 'vue';
  const usecategoryStore = useCategoryStore()
  onMounted(()=>{usecategoryStore.getCategory()})
</script>