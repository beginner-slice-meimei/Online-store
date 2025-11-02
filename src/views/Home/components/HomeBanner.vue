<!-- <script setup>
import { getBannerAPI } from '@/apis/home';
import { onMounted, ref } from 'vue';
// 定义响应式数据存放数据
const getBannerList = ref([])

// 编写函数获取接口返回数据
const getBanner = async ()=>{
  const res = await getBannerAPI()
  console.log(res)
  getBannerList.value = res.data.result
}

// 生命周期函数调用，组件挂载完毕后执行
onMounted(() =>{
  getBanner()
})
</script>
<template>
  <div class="home-banner">
    <el-carousel height="500px">
      <el-carousel-item v-for="item in getBannerList" :key="item">
        <img :src="item.imgUrl" alt="">
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<style scoped lang="scss">
.home-banner{
  width: 1240px;
  height: 500px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 98;

  img{ 
    width: 100%;
    height: 500px;
  }
}

</style> -->