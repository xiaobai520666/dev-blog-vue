import { createStore } from 'vuex'
import api from '@/services/api' // 确保路径正确

export default createStore({
    state: {
        user: null,
        token: localStorage.getItem('access_token') || null
    },
    mutations: {
        setUser(state, user) {
            state.user = user
        },
        setToken(state, token) {
            state.token = token
            localStorage.setItem('access_token', token)
        },
        logout(state) {
            state.user = null
            state.token = null
            localStorage.removeItem('access_token')
        }
    },
    actions: {
        async login({ commit }, credentials) {
            try {
                // 直接使用导入的 api 实例
                const response = await api.post('/api/user/login/', credentials)

                // 检查响应是否有效
                if (response.data && response.data.access) {
                    commit('setToken', response.data.access)

                    // 获取用户信息
                    const userResponse = await api.get('/api/user/profile/')
                    commit('setUser', userResponse.data)

                    return true
                }

                throw new Error('无效的登录响应')
            } catch (error) {
                console.error('登录失败:', error)

                // 提供更详细的错误信息
                let errorMessage = '登录失败，请稍后再试'
                if (error.response) {
                    if (error.response.status === 400) {
                        errorMessage = '用户名或密码错误'
                    } else if (error.response.status === 401) {
                        errorMessage = '认证失败，请检查凭证'
                    } else if (error.response.data && error.response.data.detail) {
                        errorMessage = error.response.data.detail
                    }
                }

                throw new Error(errorMessage)
            }
        },

        async register({ commit }, userData) {
            try {
                // 直接使用导入的 api 实例
                await api.post('/api/user/register/', userData)
                return true
            } catch (error) {
                console.error('注册失败:', error)

                let errorMessage = '注册失败，请稍后再试'
                if (error.response) {
                    if (error.response.status === 400) {
                        if (error.response.data.username) {
                            errorMessage = `用户名错误: ${error.response.data.username[0]}`
                        } else if (error.response.data.email) {
                            errorMessage = `邮箱错误: ${error.response.data.email[0]}`
                        } else if (error.response.data.password) {
                            errorMessage = `密码错误: ${error.response.data.password[0]}`
                        }
                    }
                }

                throw new Error(errorMessage)
            }
        },

        async logout({ commit }) {
            try {
                // 直接使用导入的 api 实例
                await api.post('/api/user/logout/')
            } catch (error) {
                console.error('登出失败:', error)
            } finally {
                commit('logout')
            }
        }
    },
    getters: {
        isAuthenticated: state => !!state.token,
        currentUser: state => state.user
    }
})