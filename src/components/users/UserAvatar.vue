<template>
  <div class="user-avatar" :style="avatarStyle">
    <span v-if="!imageUrl">{{ initials }}</span>
  </div>
</template>

<script>
export default {
  name: 'UserAvatar',
  props: {
    user: {
      type: Object,
      default: () => ({})
    },
    size: {
      type: Number,
      default: 40
    }
  },
  computed: {
    imageUrl() {
      return this.user?.avatar;
    },
    initials() {
      if (!this.user?.username) return '';
      const names = this.user.username.split(' ');
      return names.map(name => name[0]).join('').toUpperCase().substring(0, 2);
    },
    avatarStyle() {
      const style = {
        width: `${this.size}px`,
        height: `${this.size}px`,
        fontSize: `${this.size * 0.4}px`
      };

      if (this.imageUrl) {
        style.backgroundImage = `url(${this.imageUrl})`;
      } else {
        // 生成基于用户名的背景色
        const colors = ['#4361ee', '#3f37c9', '#4895ef', '#4cc9f0', '#f72585'];
        const hash = this.user.username?.split('').reduce((acc, char) => char.charCodeAt(0) + acc, 0) || 0;
        style.backgroundColor = colors[hash % colors.length];
      }

      return style;
    }
  }
}
</script>

<style scoped>
.user-avatar {
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  text-transform: uppercase;
}
</style>