// // 基于逻辑函数拆分业务是指把同一个组件中独立的业务带啊通过函数做分装处理，提升代码的可维护性
// import { ref, onMounted } from "vue"
// import { useRoute } from "vue-router"
// import { getCategoryAPI } from "@/apis/Layout"
// import { onBeforeRouteUpdate } from "vue-router"

// export function useCategory() {
//   //定义响应式列表，存放分类接口请求返回的数据
//   const getcategoryData = ref({})

//   //得到route实例对象
//   const route = useRoute()

//   //定义参数接收分类接口返回的数据
//   const getcategory = async (id = route.params.id) => {
//     const res = await getCategoryAPI(id)
//     console.log(res)
//     getcategoryData.value = res.data.result
//     console.log(getcategoryData.value);

//   }

//   onMounted(() => {
//     getcategory()
//   })

//   // 生命周期钩子函数解决路由缓存问题
//   onBeforeRouteUpdate((to) => {
//     getcategory(to.params.id)
//     // 存在问题：使用最新的路由参数请求分类数据
//   })

//   // 返回需要用到的数据或者方法
//   return {
//     getcategoryData
//   }
// }