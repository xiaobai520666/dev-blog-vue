import axios from 'axios'

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000',
    timeout: 10000
})

// 请求拦截器
api.interceptors.request.use(config => {
    // 从 store 获取 token（需要小心循环依赖）
    const token = localStorage.getItem('access_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, error => {
    return Promise.reject(error)
})

// 响应拦截器
api.interceptors.response.use(response => {
    return response
}, error => {
    // 统一处理错误
    if (error.response) {
        // HTTP 状态码错误处理
        if (error.response.status === 401) {
            // token 过期或无效
            console.error('认证失败，请重新登录')
            // 可以在这里触发登出操作
            localStorage.removeItem('access_token')
            window.location.reload() // 刷新页面以重置状态
        }
    }

    // 返回统一的错误格式
    return Promise.reject({
        message: error.response?.data?.detail || error.message || '请求失败',
        status: error.response?.status
    })
})

export default api