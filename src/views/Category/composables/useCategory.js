import { ref, onMounted } from "vue"
import { getCategoryAPI } from "@/apis/Layout"
import { onBeforeRouteUpdate } from 'vue-router';
import { useRoute } from 'vue-router';

export function useCategory() {
  //定义响应式列表，存放分类接口请求返回的数据
  const getcategoryData = ref({})

  //得到route实例对象
  const route = useRoute()

  //定义参数接收分类接口返回的数据
  const getcategory = async (id = route.params.id) => {
    const res = await getCategoryAPI(id)
    console.log(res);
    getcategoryData.value = res.data.result
  }

  //解决路由缓存问题，方法二：监听路由变化，变化后执行数据更新
  onBeforeRouteUpdate((to) => {
    console.log(to);
    getcategory(to.params.id)

  })

  onMounted(() => {
    getcategory()
  })

  return {
    getcategoryData
  }
}
