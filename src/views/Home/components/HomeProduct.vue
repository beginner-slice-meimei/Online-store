<script setup>

import { onMounted,ref } from 'vue';
import HomePanel from './HomePanel.vue';
import { getGoodsAPI } from '@/apis/home';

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
            <RouterLink to="/" class="goods-item">
              <img v-img-lazy="good.picture" alt="">
              <p class="name ellipsis">{{good.name}}</p>
              <p class="desc ellipsis">{{good.desc}}</p>
              <p class="price">&yen;{{good.price}}</p>
            </RouterLink>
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
    .goods-item{
      width: 220px;
      display: flex;
      flex-direction: column;
      text-align: center;
      padding: 20px 30px;
      transition: all .5s;//元素所有属性发生变化时都会以0.5秒持续时间过渡

      &:hover{
        transform: translate(0,-3px,0);
        box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
      }

      img{
        width: 160px;
        height: 160px;
      }

      p{
        padding-top: 10px;
      }

      .name {
        font-size: 16px;
      }

      .desc {
        color: #999;
        height: 29px;
      }

      .price {
        color: $priceColor;
        font-size: 20px;
      }
    }
  }
}
</style>