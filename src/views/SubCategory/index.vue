<script setup>
import { getCategoryFilterAPI } from '@/apis/subcategory';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import GoodsItem from '../Home/components/GoodsItem.vue';
import { getSubCategoryAPI } from '@/apis/subcategory';

// 面包屑导航数据
const categoryfilterData = ref({})
const route = useRoute()
const getcategoryfilter = async()=>{
  const res = await getCategoryFilterAPI(route.params.id)
  console.log(res);
  categoryfilterData.value = res.data.result
}

onMounted(()=>{getcategoryfilter()})


//商品类表导航数据
//组件切换事件
const tabchange = ()=>{
  console.log("tab组件切换了",refData.value.sortField);
  getsubgoods()
}
const subgoodsData = ref({})
const refData = ref({
  categoryId: route.params.id,
  page:1,
  pageSize:20,
  sortField:'publishTime'
})

const getsubgoods = async ()=>{
  const res = await getSubCategoryAPI(refData.value)
  console.log(res);
  subgoodsData.value = res.data.result.items
}

onMounted(()=>{
  getsubgoods()
})

//加载下一页数据
const disabled = ref(false)
const load = async()=>{
  console.log("加载更多数据了");
  refData.value.page++
  const res = await getSubCategoryAPI(refData.value)
  // 数组拼接
  subgoodsData.value = [...subgoodsData.value,...res.data.result.items]
  //加载完毕，停止监听
  if(res.data.result.items.lenghth === 0){
    disabled.value = ture
  }
}

onMounted(()=>{load()})
</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${categoryfilterData.parentId}`}">{{categoryfilterData.parentName}}</el-breadcrumb-item>
        <el-breadcrumb-item >{{categoryfilterData.name}}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <!-- 双向绑定--激活项的值会自动放到v-model的后面 -->
      <el-tabs v-model="refData.sortField"  @tab-change="tabchange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <!-- 添加v-infinite-scroll，并赋值相应的加载方法，可实现滚动到底部时自动执行加载方法 -->
      <div class="body" v-infinite-scroll="load" >
         <!-- 商品列表-->
        <GoodsItem v-for="good in subgoodsData" :goods = "good" :key="good.id" :infinite-scroll-disabled="disabled"></GoodsItem>
      </div>
    </div>
  </div>

</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  // .goods-item {
  //   display: block;
  //   width: 220px;
  //   margin-right: 20px;
  //   padding: 20px 30px;
  //   text-align: center;

  //   img {
  //     width: 160px;
  //     height: 160px;
  //   }

  //   p {
  //     padding-top: 10px;
  //   }

  //   .name {
  //     font-size: 16px;
  //   }

  //   .desc {
  //     color: #999;
  //     height: 29px;
  //   }

  //   .price {
  //     color: $priceColor;
  //     font-size: 20px;
  //   }
  // }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>