 <script setup>
 import { onMounted ,ref} from 'vue';
import HomePanel from './HomePanel.vue';
 import { getHotAPI } from '@/apis/home';

//  定义响应式列表存放获取到的人气推荐接口返回的数据
const gethotList = ref([])

//定义函数接收人气推荐接口请求返回数据
const gethot = async()=>{
  const res = await getHotAPI()
  console.log(res)
  gethotList.value = res.data.result
}

// 生命周期函数调用
onMounted(()=>{
  gethot()
})
</script>
 <template>
  <HomePanel title="人气推荐" subtitle="人气爆款 不容错过">
    <template #main>
      <ul class="goods-list">
      <li v-for="item in gethotList" :key="item.id">
        <RouterLink to="/">
          <img v-img-lazy = "item.picture"  alt="">
          <p class="title">{{item.title }}</p>
          <p class="alt">{{ item.alt }}</p>
        </RouterLink>
      </li>
    </ul>
    </template>
  </HomePanel>
 </template>

 <style scoped lang="scss">
 .goods-list{
  height: 406px;
  display: flex;
  // 主轴元素对齐方式
  justify-content: space-between;

  li{
    width: 306px;
    height: 406px;
    background: #f0f9f4;

    transition: all .5s;
    &:hover{
      transform: translate(0,-3px,0);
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

      .title{
        font-size: 22px;
        padding-top: 12px;
        text-align: center;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap; //文本不换行
      }

      .alt{
        padding-top: 12px;
        font-size: px;
        color: $priceColor;
        text-align: center;
        overflow: hidden;
        white-space: nowrap;
      }

    }
  }
 }

</style>