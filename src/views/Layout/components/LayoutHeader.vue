<template>
  <header class="app-header">
    <div class="container">
      <h1 class="logo">
        <!-- RouterLink：路由链接 下面指向首页 -->
        <RouterLink to="/">小兔鲜</RouterLink>
      </h1>
      <ul class="app-header-nav">
        <!-- v-for遍历渲染数据 -->
        <li class="home" v-for="item in categoryStore.categoryList" :key="item.id">
          <RouterLink active-class="active" :to="`/category/${item.id}`">{{item.name}}</RouterLink>
        </li>
        
      </ul>
      <div class="search">
        <i class="iconfont icon-search"></i>
        <input type="text" placeholder="搜一搜">
      </div>
    </div>
  </header>
</template>

<script setup>
import { useCategoryStore } from '@/stores/category';
// import {getCategoryAPI} from '@/apis/Layout.js'
// import { onMounted } from 'vue'
// import {ref} from 'vue'

// // 定义一个列表，存放分类数据
// const categoryList = ref([])

// // 封装一个异步函数，用于获取分类数据
// const getCategory = async() =>{
//   const res = await getCategoryAPI()
//   categoryList.value = res.data.result
// }

// //组件挂载完毕后调用函数
// onMounted(()=>{
//   getCategory()
// })

const categoryStore = useCategoryStore()
</script>

<style scoped lang="scss">
  .app-header{
    background: #fff;

    .container{
      display: flex;
      align-items: center;
    }

    .logo{
      width: 200px;

      a{
        display: block;
        height: 132px;
        width: 100%;
        text-indent: -9999px;
        background: url('@/assets/images/logo.png') no-repeat center 18px / contain;
      }
    }
    .app-header-nav{
      width: 820px;
      display: flex;
      padding-left: 40px;
      position: relative;
      z-index: 998;

      li{
        margin-right: 40px;
        width: 38px;
        text-align: center;

        a{
          font-size: 16px;
          line-height: 32px;
          height: 32px;
          display: inline-block;

          // 当鼠标悬停时以及当菜单项处于激活状态时，都会显示相同的样式
          &:hover{
            color: $xtxColor;
            border-bottom: 1px solid $xtxColor;
          }
        }

        .active{
          color: $xtxColor;
          border-bottom:  1px solid $xtxColor;
        }
      }
    }
    .search{
      display: flex;
      align-items: center;
      width: 170px;
      height: 32px;
      line-height: 32px;
      border-bottom: 1px solid #e7e7e7;

      .icon-search{
        font-size: 18px;
        margin-left: 5px;
        flex-shrink: 0; //防止图标被压缩
      }

      input{
        flex: 1;
        padding: 0 5px;
        border: none;           // 去除默认边框
        outline: none;          // 去除焦点边框
        color: #666;
      }
    }
  }
</style>