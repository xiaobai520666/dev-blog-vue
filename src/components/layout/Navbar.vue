<template>
  <nav class="navbar">
    <div class="container">
      <router-link to="/" class="logo">
        <i class="fas fa-blog"></i>
        <span>博客空间</span>
      </router-link>

      <div class="nav-links">
        <router-link to="/">首页</router-link>
        <router-link to="/categories">分类</router-link>
        <router-link to="/about">关于</router-link>

        <template v-if="$store.getters['user/isAuthenticated']">
          <router-link to="/create-post" class="create-btn">
            <i class="fas fa-plus"></i> 写文章
          </router-link>
          <div class="user-dropdown">
            <UserAvatar :user="$store.getters['user/currentUser']" :size="35" />
            <span class="username">{{ $store.getters['user/currentUser']?.username || '用户' }}</span>
            <div class="dropdown-content">
              <router-link to="/profile">个人中心</router-link>
              <router-link to="/my-posts">我的文章</router-link>
              <a @click="logout">退出登录</a>
            </div>
          </div>
        </template>

        <template v-else>
          <router-link to="/login">登录</router-link>
          <router-link to="/register" class="register-btn">注册</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script>
import UserAvatar from '@/components/users/UserAvatar.vue'

export default {
  name: 'NavBar',
  components: {
    UserAvatar
  },
  methods: {
    logout() {
      this.$store.dispatch('user/logout');
      this.$router.push('/');
    }
  }
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
}

.logo i {
  margin-right: 10px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 25px;
}

.nav-links a {
  color: var(--dark);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
  padding: 8px 12px;
  border-radius: 5px;
}

.nav-links a:hover:not(.create-btn, .register-btn) {
  background: #f5f7fa;
}

.create-btn {
  background: var(--primary);
  color: white !important;
  padding: 8px 15px !important;
  border-radius: 5px;
}

.create-btn:hover {
  background: var(--secondary) !important;
  transform: translateY(-2px);
}

.register-btn {
  background: transparent;
  border: 2px solid var(--primary);
  color: var(--primary) !important;
  padding: 6px 15px !important;
  border-radius: 5px;
}

.register-btn:hover {
  background: rgba(67, 97, 238, 0.1);
}

.user-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 5px;
}

.user-dropdown:hover {
  background: #f5f7fa;
}

.user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

.dropdown-content {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  min-width: 160px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-radius: 5px;
  z-index: 1;
  overflow: hidden;
}

.dropdown-content a {
  display: block;
  padding: 12px 16px;
  color: var(--dark);
  text-decoration: none;
}

.dropdown-content a:hover {
  background: #f5f7fa;
}

.user-dropdown:hover .dropdown-content {
  display: block;
}
</style>