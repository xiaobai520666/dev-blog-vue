<template>
  <div class="home">
    <!-- Banner区域 -->
    <div class="banner">
      <div class="banner-content">
        <h1>发现精彩内容</h1>
        <p>探索世界，分享见解，连接思想</p>
        <SearchBar @search="handleSearch" />
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="container">
      <!-- 分类筛选 -->
      <div class="category-filter">
        <CategoryFilter
            :categories="categories"
            @filter="handleFilter"
            @reset="resetFilter"
        />
      </div>

      <!-- 文章列表 -->
      <div class="post-list">
        <div v-if="loading" class="loading">
          <i class="fas fa-spinner fa-spin"></i> 加载中...
        </div>

        <div v-else-if="posts.length === 0" class="no-results">
          <i class="fas fa-search"></i>
          <p>没有找到相关文章</p>
        </div>

        <div v-else class="posts">
          <PostCard
              v-for="post in posts"
              :key="post.id"
              :post="post"
          />
        </div>
      </div>

      <!-- 分页 -->
      <div v-if="posts.length > 0" class="pagination">
        <button
            @click="prevPage"
            :disabled="currentPage === 1"
            class="pagination-btn"
        >
          <i class="fas fa-chevron-left"></i>
        </button>

        <span class="page-info">第 {{ currentPage }} 页 / 共 {{ totalPages }} 页</span>

        <button
            @click="nextPage"
            :disabled="currentPage === totalPages"
            class="pagination-btn"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import SearchBar from '@/components/search/SearchBar.vue'
import CategoryFilter from '@/components/posts/CategoryFilter.vue'
import PostCard from '@/components/posts/PostCard.vue'

export default {
  name: 'Home',
  components: {
    SearchBar,
    CategoryFilter,
    PostCard
  },
  data() {
    return {
      loading: true,
      posts: [], // 初始化为空数组
      categories: [
        { id: 1, name: '技术' },
        { id: 2, name: '生活' },
        { id: 3, name: '旅行' },
        { id: 4, name: '美食' },
        { id: 5, name: '设计' }
      ],
      currentCategory: null,
      searchQuery: '',
      currentPage: 1,
      pageSize: 8,
      totalPosts: 0
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalPosts / this.pageSize)
    }
  },
  mounted() {
    this.fetchPosts()
  },
  methods: {
    async fetchPosts() {
      this.loading = true;
      try {
        const params = {
          page: this.currentPage,
          page_size: this.pageSize,
          category: this.currentCategory,
          search: this.searchQuery
        };

        const response = await this.$api.get('/api/posts/', { params });
        this.posts = response.data.results || []; // 确保 posts 是一个数组
        this.totalPosts = response.data.count || 0;
      } catch (error) {
        console.error('获取文章失败:', error);
      } finally {
        this.loading = false;
      }
    },
    handleSearch(query) {
      this.searchQuery = query
      this.currentPage = 1
      this.fetchPosts()
    },
    handleFilter(categoryId) {
      this.currentCategory = categoryId
      this.currentPage = 1
      this.fetchPosts()
    },
    resetFilter() {
      this.currentCategory = null
      this.currentPage = 1
      this.fetchPosts()
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        this.fetchPosts()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        this.fetchPosts()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }
}
</script>

<style scoped>
.home {
  padding-bottom: 50px;
}

.banner {
  height: 450px;
  background-size: cover;
  background-blend-mode: overlay;
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80) center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 50px;
}

.banner-content {
  max-width: 800px;
  padding: 0 20px;
}

.banner h1 {
  font-size: 3rem;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.banner p {
  font-size: 1.5rem;
  margin-bottom: 30px;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
}

.category-filter {
  margin: 30px 0;
}

.post-list {
  margin: 40px 0;
}

.posts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

.loading, .no-results {
  text-align: center;
  padding: 50px;
  font-size: 1.2rem;
  color: #666;
}

.loading i {
  margin-right: 10px;
  font-size: 1.5rem;
}

.no-results i {
  font-size: 3rem;
  margin-bottom: 20px;
  color: #ccc;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 40px;
}

.pagination-btn {
  background: var(--primary);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
  margin: 0 10px;
}

.pagination-btn:hover:not(:disabled) {
  background: var(--secondary);
  transform: translateY(-3px);
}

.pagination-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.page-info {
  font-size: 1.1rem;
  font-weight: 500;
  color: #555;
}
</style>