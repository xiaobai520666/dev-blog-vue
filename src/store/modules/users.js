const state = {
    user: null,
    token: localStorage.getItem('access_token') || null
}

const mutations = {
    SET_USER(state, user) {
        state.user = user
    },

    SET_TOKEN(state, token) {
        state.token = token
        localStorage.setItem('access_token', token)
    },

    CLEAR_AUTH(state) {
        state.user = null
        state.token = null
        localStorage.removeItem('access_token')
    }
}

const actions = {
    async login({ commit }, credentials) {
        try {
            const response = await this.$services.user.login(credentials)
            commit('SET_TOKEN', response.data.access)

            // 获取用户信息
            const profile = await this.$services.user.getProfile()
            commit('SET_USER', profile.data)

            return true
        } catch (error) {
            console.error('登录失败:', error)
            throw error
        }
    },

    async register({ commit }, userData) {
        try {
            await this.$services.user.register(userData)
            return true
        } catch (error) {
            console.error('注册失败:', error)
            throw error
        }
    },

    async logout({ commit }) {
        try {
            await this.$services.user.logout()
        } catch (error) {
            console.error('登出失败:', error)
        }
        commit('CLEAR_AUTH')
    },

    async fetchProfile({ commit }) {
        try {
            const response = await this.$services.user.getProfile()
            commit('SET_USER', response.data)
            return response.data
        } catch (error) {
            console.error('获取用户信息失败:', error)
            throw error
        }
    }
}

const getters = {
    isAuthenticated: state => !!state.token,
    currentUser: state => state.user
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}