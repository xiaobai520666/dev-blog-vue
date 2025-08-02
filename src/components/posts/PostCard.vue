<template>
  <div class="post-card">
    <!-- 文章图片 -->
    <div class="post-image" :style="{ backgroundImage: `url(${postImage})` }">
      <div class="category-tag">{{ post.category?.name || '未分类' }}</div>
    </div>

    <div class="post-content">
      <!-- 文章标题 -->
      <h3 class="post-title">
        <router-link :to="`/post/${post.id}`">{{ post.title }}</router-link>
      </h3>

      <!-- 文章摘要 -->
      <p class="post-excerpt">{{ post.excerpt || '暂无摘要' }}</p>

      <!-- 文章元数据 -->
      <div class="post-meta">
        <div class="author-info">
          <div class="author-avatar">
            <i class="fas fa-user"></i>
          </div>
          <span class="author-name">{{ post.author?.username || '未知作者' }}</span>
        </div>

        <div class="meta-item">
          <i class="far fa-calendar-alt"></i>
          <span>{{ formattedDate }}</span>
        </div>

        <div class="meta-item">
          <i class="far fa-eye"></i>
          <span>{{ post.views || 0 }} 阅读</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PostCard',
  props: {
    post: {
      type: Object,
      required: true
    }
  },
  computed: {
    postImage() {
      // 如果没有图片，使用默认占位图
      return this.post.image || 'https://via.placeholder.com/400x200?text=Blog+Image';
    },
    formattedDate() {
      if (!this.post.created_at) return '未知日期';
      const date = new Date(this.post.created_at);
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
    }
  }
}
</script>

<style scoped>
.post-card {
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.post-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.post-image {
  height: 180px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.category-tag {
  position: absolute;
  top: 15px;
  left: 15px;
  background: var(--primary);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.post-content {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.post-title {
  font-size: 1.3rem;
  margin-bottom: 12px;
}

.post-title a {
  color: var(--dark);
  text-decoration: none;
  transition: var(--transition);
}

.post-title a:hover {
  color: var(--primary);
}

.post-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
  flex-grow: 1;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #eee;
  padding-top: 15px;
  font-size: 0.85rem;
  color: #777;
}

.author-info {
  display: flex;
  align-items: center;
}

.author-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  margin-right: 8px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

.author-name {
  font-weight: 500;
}

.meta-item {
  display: flex;
  align-items: center;
}

.meta-item i {
  margin-right: 5px;
}
</style>