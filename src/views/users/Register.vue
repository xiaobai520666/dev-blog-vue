<template>
  <div class="register-page">
    <div class="container">
      <div class="register-card">
        <div class="card-header">
          <h2>创建新账户</h2>
          <p>加入我们的博客社区</p>
        </div>

        <div class="card-body">
          <AuthForm
              form-type="register"
              @submit="handleSubmit"
              :loading="loading"
              :error="error"
          />

          <div class="login-link">
            已有账号? <router-link :to="{ name: 'Login' }">立即登录</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AuthForm from '@/components/users/AuthForm.vue'

export default {
  name: 'RegisterPage',
  components: {
    AuthForm
  },
  data() {
    return {
      loading: false,
      error: null
    }
  },
  methods: {
    async handleSubmit(userData) {
      if (userData.password !== userData.confirmPassword) {
        this.error = '两次输入的密码不一致'
        return
      }

      this.loading = true
      this.error = null

      try {
        await this.$store.dispatch('user/register', {
          username: userData.username,
          email: userData.email,
          password: userData.password,
          name: userData.fullname
        })

        this.$router.push({ name: 'Login' })
        this.$notify.success({
          title: '注册成功',
          message: '您的账户已创建，请登录'
        })
      } catch (error) {
        this.error = error.response?.data?.detail || '注册失败，请检查您的输入'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>


<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 50px 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.register-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  width: 100%;
  max-width: 600px;
}

.card-header {
  background: linear-gradient(to right, var(--primary), var(--secondary));
  color: white;
  padding: 30px;
  text-align: center;
}

.card-header h2 {
  font-size: 2.2rem;
  margin-bottom: 10px;
}

.card-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.card-body {
  padding: 30px;
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.form-row .form-group {
  flex: 1;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 14px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: var(--transition);
}

.form-group input:focus {
  border-color: var(--accent);
  outline: none;
  box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
}

.terms {
  display: flex;
  align-items: center;
  margin: 25px 0;
}

.terms input {
  margin-right: 10px;
}

.terms a {
  color: var(--primary);
  text-decoration: none;
}

.terms a:hover {
  text-decoration: underline;
}

.btn-register {
  width: 100%;
  padding: 14px;
  background: linear-gradient(to right, var(--primary), var(--secondary));
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.btn-register:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 7px 15px rgba(67, 97, 238, 0.3);
}

.btn-register:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-link {
  text-align: center;
  color: #666;
  margin-top: 25px;
}

.login-link a {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
}

.login-link a:hover {
  text-decoration: underline;
}

.error {
  color: var(--error);
  text-align: center;
  margin-top: 15px;
  font-weight: 500;
}
</style>