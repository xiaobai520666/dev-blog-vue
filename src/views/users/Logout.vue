<template>
  <div class="logout-page">
    <div class="container">
      <div class="logout-card">
        <div class="card-icon">
          <i class="fas fa-sign-out-alt"></i>
        </div>
        <h2>您已成功登出</h2>
        <p>感谢您使用我们的博客平台</p>

        <div class="actions">
          <router-link to="/login" class="btn-login">
            重新登录
          </router-link>
          <router-link to="/" class="btn-home">
            返回首页
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Logout',
  mounted() {
    this.$store.dispatch('logout')
  }
}
</script>

<style scoped>
.logout-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.logout-card {
  background: white;
  border-radius: 15px;
  box-shadow: var(--shadow);
  padding: 50px;
  text-align: center;
  max-width: 500px;
  width: 100%;
}

.card-icon {
  font-size: 5rem;
  color: var(--primary);
  margin-bottom: 30px;
}

.logout-card h2 {
  font-size: 2rem;
  margin-bottom: 15px;
  color: var(--dark);
}

.logout-card p {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 30px;
}

.actions {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.btn-login, .btn-home {
  padding: 12px 30px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
}

.btn-login {
  background: linear-gradient(to right, var(--primary), var(--secondary));
  color: white;
}

.btn-login:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 15px rgba(67, 97, 238, 0.3);
}

.btn-home {
  border: 2px solid var(--primary);
  color: var(--primary);
}

.btn-home:hover {
  background: rgba(67, 97, 238, 0.1);
  transform: translateY(-3px);
}
</style>