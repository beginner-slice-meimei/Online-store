<template>
  <!-- 二级路由出口 --> 
   <LayoutNav />
   <LayoutHeader />
   <router-view />
   <LayoutFooter />

</template>

<script setup>
  import LayoutNav from './components/LayoutNav.vue'
  import LayoutHeader from './components/LayoutHeader.vue';
  import LayoutFooter from './components/LayoutFooter.vue';
</script>