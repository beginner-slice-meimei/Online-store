<script setup>
import { onMounted,ref} from 'vue';
import HomePanel from './HomePanel.vue';
import {findNewAPI} from '@/apis/home'

// 定义响应式数组存放获取得到的数据
const finNewList = ref([])
// 编写函数获取接口返回数据
const findnew = async() =>{
  const res = await findNewAPI()
  console.log(res); 
  finNewList.value = res.data.result
}

onMounted(()=>{
  findnew()
})
</script>
<template>
  <HomePanel title="新鲜好物" subtitle="新鲜出炉 品质靠谱">
      <template #main>
        <ul class="goods-list">
        <li v-for="item in finNewList" :key="item.id">
          <RouterLink :to="`/detail/${item.id}`">
            <img :src="item.picture" alt="" />
            <p class="name">{{ item.name }}</p>
            <p class="price">&yen;{{ item.price }}</p>
          </RouterLink>
        </li>
      </ul>
      </template>
  </HomePanel>
  
</template>

<style scoped lang='scss'>
.goods-list{
  // width: 1240px;
  height: 406px;
  display: flex;
  // flex-wrap: wrap;
  justify-content: space-between;
  li{
    width: 306px;
    height: 406px;

    background: #f0f9f4;
    // 表示元素的所有属性（all）在发生变化时，都会以0.5秒的持续时间进行平滑过渡
    transition: all .5s;
    // 当鼠标悬停在元素上时，元素会向上移动3像素，同时出现一个阴影，整个过程持续0.5秒，产生一个平滑的过渡效果
    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }
    a{
      display:flex;
      width: 100%;
      height: 100%;
      flex-direction: column;

      &:hover{
        background: #e3f9f4;
      }

      img{
        width: 100%;
        height: 306px;
      }

      .name{
        font-size: 22px;
        padding-top: 12px;
        text-align: center;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap; //文本不换行
      }

      .price{
        padding-top: 12px;
        font-size: 22px;
        color: $priceColor;
        text-align: center;
        overflow: hidden;
        white-space: nowrap;
      }

    }
  }
  
}
</style>