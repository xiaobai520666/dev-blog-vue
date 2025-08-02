<template>
  <form @submit.prevent="submitForm">
    <div class="form-group">
      <label for="username">用户名</label>
      <input
          type="text"
          id="username"
          v-model="formData.username"
          placeholder="请输入用户名"
          required
      >
    </div>

    <div class="form-group">
      <label for="password">密码</label>
      <input
          type="password"
          id="password"
          v-model="formData.password"
          placeholder="请输入密码"
          required
      >
    </div>

    <div v-if="formType === 'register'" class="form-group">
      <label for="email">电子邮箱</label>
      <input
          type="email"
          id="email"
          v-model="formData.email"
          placeholder="请输入电子邮箱"
          required
      >
    </div>

    <div v-if="formType === 'register'" class="form-group">
      <label for="fullname">姓名</label>
      <input
          type="text"
          id="fullname"
          v-model="formData.fullname"
          placeholder="请输入您的姓名"
      >
    </div>

    <div v-if="formType === 'login'" class="form-options">
      <div class="remember-me">
        <input type="checkbox" id="remember" v-model="rememberMe">
        <label for="remember">记住我</label>
      </div>
      <router-link to="#" class="forgot-password">忘记密码?</router-link>
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <button type="submit" class="auth-button" :disabled="loading">
      <span v-if="loading">
        <i class="fas fa-spinner fa-spin"></i> 处理中...
      </span>
      <span v-else>{{ formType === 'login' ? '登录' : '注册' }}</span>
    </button>
  </form>
</template>

<script>
export default {
  name: 'AuthForm',
  props: {
    formType: {
      type: String,
      default: 'login',
      validator: value => ['login', 'register'].includes(value)
    },
    loading: Boolean,
    error: String
  },
  data() {
    return {
      formData: {
        username: '',
        password: '',
        email: '',
        fullname: ''
      },
      rememberMe: false
    }
  },
  methods: {
    submitForm() {
      this.$emit('submit', {
        ...this.formData,
        remember: this.rememberMe
      });
    }
  }
}
</script>

<style scoped>
.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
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
  margin-bottom: 1.5rem;
}

.remember-me {
  display: flex;
  align-items: center;
}

.remember-me input {
  margin-right: 0.5rem;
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

.error-message {
  color: var(--error);
  margin-bottom: 1rem;
  text-align: center;
  font-weight: 500;
}

.auth-button {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(to right, var(--primary), var(--secondary));
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.auth-button:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 7px 15px rgba(67, 97, 238, 0.3);
}

.auth-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>