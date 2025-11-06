<script setup>
// 以24小时热榜为例获取数据渲染模板
// 1.封装接口
// 2.调用接口渲染模板
import { ref,onMounted,computed } from 'vue'
import { getDetailHotAPI } from '@/apis/detail'
import { useRoute } from 'vue-router'

const goodList = ref([])
const route = useRoute()
const getHotList = async () => {
  const res = await getDetailHotAPI({
    id: route.params.id,
    type:  props.type
  })
  console.log(res);
  
  goodList.value = res.data.result
}
onMounted(()=>{
  getHotList()
})

// 定义props参数
const props = defineProps({
  type:Number,//// 1代表24小时热销榜 2代表周热销榜 3代表总热销榜 可以使用type去适配title和数据列表
  default:1
})

//适配不同的title
const TITLEMAP = {
  1: '24小时热榜',
  2: '周热榜', 
}
const title = computed(() => TITLEMAP[props.type])

</script>

<template>
<div class="goods-hot">
  <h3>{{title}}</h3>
  <!-- 商品区块 -->
   <RouterLink :to="`/detail/${item.id}`" class="goods-items" v-for="item in goodList" :key="item.id">
    <img :src="item.picture" alt="">
    <p class="name ellipsis">{{item.name}}</p>
    <p class="desc ellipsis">{{item.desc}}</p>
    <p class="price">&yen;{{item.price}}</p>
   </RouterLink>
</div>

</template>

<style scoped lang="scss">
.goods-hot{

  h3{
    height: 70px;
    background: $helpColor;
    color: #fff;
    font-size: 18px;
    line-height: 70px;
    padding-left: 25px;
    margin-bottom: 10px;
    font-weight: normal;
  }
  .goods-items{
    display: block;
    width: 220px;
    padding: 16px 30px;
    margin-bottom: 6px;
    text-align: center;
    background: #fff;
    box-shadow: 0 3px 6px rgb(0 0 0 / 20%);

    img{
      height: 160px;
      width: 160px;
    }
    p {
      padding-top: 10px;
    }
    .name{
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

</style>