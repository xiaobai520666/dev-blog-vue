<template>
  <div class="social-login">
    <div class="divider">
      <span>或者使用社交账号登录</span>
    </div>

    <div class="social-buttons">
      <button
          v-for="provider in providers"
          :key="provider.id"
          class="social-btn"
          :class="provider.class"
          @click="loginWith(provider.id)"
      >
        <i :class="provider.icon"></i>
        {{ provider.name }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SocialLogin',
  data() {
    return {
      providers: [
        { id: 'google', name: 'Google', icon: 'fab fa-google', class: 'google' },
        { id: 'github', name: 'GitHub', icon: 'fab fa-github', class: 'github' },
        { id: 'weibo', name: '微博', icon: 'fab fa-weibo', class: 'weibo' }
      ]
    }
  },
  methods: {
    loginWith(provider) {
      this.$emit('social-login', provider);
    }
  }
}
</script>

<style scoped>
.social-login {
  margin: 30px 0;
}

.divider {
  position: relative;
  text-align: center;
  margin-bottom: 20px;
  color: #777;
}

.divider::before,
.divider::after {
  content: "";
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: #ddd;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.social-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-btn {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 500;
}

.social-btn.google {
  border-color: #db4437;
  color: #db4437;
}

.social-btn.github {
  border-color: #333;
  color: #333;
}

.social-btn.weibo {
  border-color: #e6162d;
  color: #e6162d;
}

.social-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}
</style>