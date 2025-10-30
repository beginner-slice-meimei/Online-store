<script setup>

import { onMounted,ref } from 'vue';
import HomePanel from './HomePanel.vue';
import { getGoodsAPI } from '@/apis/home';
import GoodsItem from './GoodsItem.vue';

//定义响应式列表存放产品接口返回的值
const goodsList = ref([])

//定义一个函数接受产品接口返回的的值
const getgoods = async ()=>{
  const res = await getGoodsAPI()
  console.log(res)
  goodsList.value = res.data.result
  
}

onMounted(()=>{
  getgoods()
})
</script>

<template>
  <div class="home-product">
    <HomePanel :title="cate.name" v-for="cate in goodsList" :key="cate.id">
      <template #main>
        <div class="box">
          <RouterLink class="cover" to="/">
            <img v-img-lazy="cate.picture" alt="">
            <strong class="label">
              <span>{{ cate.name }}馆</span>
              <span>{{cate.saleInfo}}</span>
            </strong>
          </RouterLink>
          <ul class="good-list">
            <li v-for="good in cate.goods" :key="good.id">
              <GoodsItem :goods="good"></GoodsItem>
            </li>
          </ul>
        </div>
      </template>
    </HomePanel>
  </div>
  
</template>

<style scoped lang="scss">
.home-product{
  background: #fff;
  margin-top: 20px;

  .box{
    display: flex;

    .cover{
      width: 240px;
      height: 610px;
      margin-right: 10px;
      position: relative;

      img{
        width:240px;
        height: 100%;
      }

      .label{
        width: 188px;
        height: 66px;
        display: flex;
        color: #fff;
        font-weight: normal;
        font-size: 18px;
        position: absolute;
        top: 50%;
        transform: translate(0,-50%,0); //这行代码的作用是将元素在垂直方向上居中，同时利用3D变换来优化性能

        span{
          text-align: center;

          &:first-child{
            width: 76px;
            background: rgba(0, 0, 0, 0.9);
          }

          &:last-child{
            flex: 1;
            background: rgba(0, 0, 0, 0.7);
          }
        }

      }
    }
    .good-list{
      width: 990px;
      display: flex;
      flex-wrap: wrap;

      li{
        width: 240px;
        height: 300px;
        margin-right: 10px;
        margin-bottom: 10px;

        // :nth-last-child() 是一个 CSS 伪类选择器，它从最后一个子元素开始计数。
        // 括号内的参数 -n + 4 是一个公式，表示选择从倒数第一个到倒数第四个，即最后四个子元素
        &:nth-last-child(-n+4){
          margin-bottom: 0;
        }

        &:nth-child(4n){
          margin-right: 0px;
        }
      }
    }
    
  }
}
</style>