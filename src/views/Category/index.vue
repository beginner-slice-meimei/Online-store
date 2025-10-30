<script setup>
import { getCategoryAPI } from '@/apis/category';
import { onMounted,ref} from 'vue';
//获取参数的方法
import { useRoute } from 'vue-router';

  //定义响应式列表，存放分类接口请求返回的数据
  const getcategoryData = ref({})

  //得到route实例对象
  const route = useRoute()

  //定义参数接收分类接口返回的数据
  const getcategory = async ()=>{
   const res = await getCategoryAPI(route.params.id)
   getcategoryData.value = res.data.result
  }

  onMounted(()=>{
    getcategory()
  })
</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 面包屑 -->
       <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{path: '/'}">首页</el-breadcrumb-item>
        <el-breadcrumb-item >{{getcategoryData.name}}</el-breadcrumb-item>
       </el-breadcrumb>
    </div>
  </div>
</template>

<style scoped lang="scss">


</style>