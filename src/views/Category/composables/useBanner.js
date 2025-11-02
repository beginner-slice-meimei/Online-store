// 基于逻辑函数拆分业务是指把同一个组件中独立的业务带啊通过函数做分装处理，提升代码的可维护性
import { ref, onMounted } from "vue"
import { getBannerAPI } from "@/apis/home"

//封装轮播图业务
export function useBanner() {
  const getBannerList = ref([])
  const getbanner = async () => {
    const res = await getBannerAPI({
      distributionSite: '2'
    })
    getBannerList.value = res.data.result
  }

  onMounted(() => {
    getbanner()
  })

  //导出需要用到的数据或者方法
  return {
    getBannerList
  }
}