<script setup>
import { getCategoryAPI } from '@/apis/category';
import { onMounted,ref} from 'vue';
// import { getBannerAPI } from '@/apis/home';
import GoodsItem from '../Home/components/GoodsItem.vue';
import { onBeforeRouteUpdate } from 'vue-router';

import { useBanner } from './composables/useBanner';
// import { useCategory } from './composables/useCategory';

// const {getcategoryData} = useCategory()

//获取参数的方法
import { useRoute } from 'vue-router';

  // 定义响应式列表，存放分类接口请求返回的数据
  const getcategoryData = ref({})

  //得到route实例对象
  const route = useRoute()

  //定义参数接收分类接口返回的数据
  const getcategory = async (id = route.params.id)=>{
   const res = await getCategoryAPI(id)
   console.log(res);
   getcategoryData.value = res.data.result
  }

  onMounted(()=>{
    getcategory()
  })

  //解决路由缓存问题，方法二：监听路由变化，变化后执行数据更新
  onBeforeRouteUpdate((to)=>{
    console.log(to);
    getcategory(to.params.id)
    
  })

  // 获取轮播图数据
  const {getBannerList} = useBanner()


  // const getBannerList = ref([])
  // const getbanner = async()=>{
  //  const res = await getBannerAPI({
  //   distributionSite: '2'
  //  })
  //  getBannerList.value = res.data.result
  // }
  // onMounted(()=>{
  //   getbanner ()
  // })
</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 面包屑 -->
      <div class="bread">
        <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{path: '/'}">首页</el-breadcrumb-item>
        <el-breadcrumb-item >{{getcategoryData.name}}</el-breadcrumb-item>
       </el-breadcrumb>
      </div>

      <!-- 轮播图 -->
      <div class="home-banner">
        <el-carousel height="500px">
          <el-carousel-item v-for="item in getBannerList" :key="item">
            <img :src="item.imgUrl" alt="">
          </el-carousel-item>
        </el-carousel>
      </div> 

      <!-- 分类列表 -->
      <div class="sub-list">
        <h3>全部分类</h3>
        <ul>
          <li v-for="i in getcategoryData.children" :key="i.id">
            <!-- 二级分类跳转设置 -->
            <RouterLink :to="`/category/sub/${i.id}`">
              <img :src="i.picture" />
              <p>{{ i.name }}</p>
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="ref-goods" v-for="item in getcategoryData.children" :key="item.id">
        <div class="head">
          <h3>- {{ item.name }}-</h3>
        </div>
        <div class="body">
          <GoodsItem v-for="good in item.goods" :goods="good" :key="good.id" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.top-category {
  h3 {
    font-size: 28px;
    color: #666;
    font-weight: normal;
    text-align: center;
    line-height: 100px;
  }
  //面包屑样式
  .bread {
    height: 50px;
    display: flex;
    align-items: center;
  }
  //轮播图样式
  .home-banner{
    width: 1240px;
    height: 500px;

    img{ 
      width: 100%;
      height: 500px;
    }
  }
  // 类表数据样式
  .sub-list {
    margin-top: 20px;
    background-color: #fff;

    ul {
      display: flex;
      padding: 0 32px;
      flex-wrap: wrap;


      li {
        width: 168px;
        height: 160px;


        a {
          text-align: center;
          display: block;
          font-size: 16px;

          img {
            width: 100px;
            height: 100px;
          }

          p {
            line-height: 40px;
          }

          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }

  .ref-goods {
    background-color: #fff;
    margin-top: 20px;
    position: relative;

    .head {
      .xtx-more {
        position: absolute;
        top: 20px;
        right: 20px;
      }

      .tag {
        text-align: center;
        color: #999;
        font-size: 20px;
        position: relative;
        top: -20px;
      }
    }

    .body {
      display: flex;
      justify-content: space-around;
      padding: 0 40px 30px;
    }
  }

  .bread-container {
    padding: 25px 0;
  }
}

</style>