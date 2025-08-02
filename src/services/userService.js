import api from './api'

export default {
    login(credentials) {
        return api.post('/api/user/login/', credentials)
    },

    register(userData) {
        return api.post('/api/user/register/', userData)
    },

    logout() {
        return api.post('/api/user/logout/')
    },

    getProfile() {
        return api.get('/api/user/profile/')
    },

    updateProfile(profileData) {
        return api.put('/api/user/profile/', profileData)
    }
}