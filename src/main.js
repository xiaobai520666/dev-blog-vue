import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import api from './services/api' // 确保路径正确

const app = createApp(App)

// 将 API 服务添加到应用全局属性（供组件使用）
app.config.globalProperties.$api = api

// 不需要将 API 附加到 store，因为我们直接导入
app.use(router)
app.use(store)

app.mount('#app')