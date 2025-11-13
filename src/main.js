// import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引入初始化样式
import '@/styles/common.scss'

// 将持久化插件添加到pinia实例上
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import { lazyPlugin } from './directives'
const app = createApp(App)


// 注册插件
const pinia = createPinia()
app.use(pinia)
// 注册持久化插件
pinia.use(piniaPluginPersistedstate)
app.use(router)
app.use(lazyPlugin)
app.mount('#app')

