
// 数据懒加载
import { useIntersectionObserver } from '@vueuse/core'

//定义懒加载插件
export const lazyPlugin = {
  //固定方法
  install(app) {
    // 自定义指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        //el:指定绑定的元素
        //binding:binding.value 指令等于后面绑定的表达式的值 图片url
        console.log(el, binding.value);
        const { stop } = useIntersectionObserver(
          el,
          ([{ isIntersecting }]) => {
            console.log(isIntersecting);
            if (isIntersecting) {
              el.src = binding.value
              // 一旦图片加载后，我们可能希望停止观察以避免不必要的开销
              stop()
            }
          },
        )
      }
    })
  }
}