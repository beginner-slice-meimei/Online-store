<script setup>
  import HomeCategory from './components/HomeCategory.vue'
  import HomeBanner from './components/HomeBanner.vue'
  import HomeNew from './components/HomeNew.vue'
  import HomeHot from './components/HomeHot.vue'
  import HomeProduct from './components/HomeProduct.vue'
  import HomePanel from './components/HomePanel.vue'
</script>
<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <HomeProduct />

  <!-- 测试面板组件 （静态属性直接传递）-->
  <HomePanel title="新鲜好物" subtitle="新鲜好物 好物多多">
    <div>我是新鲜好物的插槽</div>
  </HomePanel>
  <HomePanel title="人气推荐" subtitle="人气推荐 推荐多多">
    <div>我是人气推荐的插槽</div>
  </HomePanel>

</template>

