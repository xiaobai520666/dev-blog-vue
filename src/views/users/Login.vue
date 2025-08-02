<template>
  <div class="login-page">
    <div class="container">
      <div class="login-card">
        <div class="card-header">
          <h2>欢迎回来</h2>
          <p>请登录您的账户</p>
        </div>

        <div class="card-body">
          <AuthForm
              form-type="login"
              @submit="handleSubmit"
              :loading="loading"
              :error="error"
          />

          <SocialLogin @social-login="handleSocialLogin" />

          <div class="register-link">
            还没有账号? <router-link :to="{ name: 'Register' }">立即注册</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AuthForm from '@/components/users/AuthForm.vue'
import SocialLogin from '@/components/users/SocialLogin.vue'

export default {
  name: 'LoginPage',
  components: {
    AuthForm,
    SocialLogin
  },
  data() {
    return {
      loading: false,
      error: null
    }
  },
  methods: {
    async handleSubmit(credentials) {
      this.loading = true;
      this.error = null;

      try {
        // 调用 Vuex action
        await this.$store.dispatch('login', credentials);

        // 只有在登录成功后才跳转
        this.$router.push({ name: 'Home' });
      } catch (error) {
        this.error = error.message;
        console.error('登录错误:', error);
      } finally {
        this.loading = false;
      }
    }
  },
    handleSocialLogin(provider) {
      // 这里处理第三方登录，例如重定向到OAuth认证端点
      console.log(`使用 ${provider} 登录`)
      this.$notify.info({
        title: '第三方登录',
        message: `正在使用${provider}登录...`
      })
    }
  }

</script>

<style scoped>
.login-page {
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

.login-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  width: 100%;
  max-width: 500px;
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

.form-group {
  margin-bottom: 25px;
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

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.remember-me {
  display: flex;
  align-items: center;
}

.remember-me input {
  margin-right: 8px;
}

.forgot-password {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
}

.forgot-password:hover {
  text-decoration: underline;
}

.btn-login {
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
  margin-bottom: 20px;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 7px 15px rgba(67, 97, 238, 0.3);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.social-login {
  text-align: center;
  margin: 30px 0;
}

.social-login p {
  position: relative;
  margin-bottom: 20px;
  color: #777;
}

.social-login p::before,
.social-login p::after {
  content: "";
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: #ddd;
}

.social-login p::before {
  left: 0;
}

.social-login p::after {
  right: 0;
}

.social-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.social-btn {
  padding: 10px 20px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: white;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 500;
}

.social-btn.google {
  color: #db4437;
}

.social-btn.github {
  color: #333;
}

.social-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
}

.register-link {
  text-align: center;
  color: #666;
  margin-top: 20px;
}

.register-link a {
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
}

.register-link a:hover {
  text-decoration: underline;
}
</style>