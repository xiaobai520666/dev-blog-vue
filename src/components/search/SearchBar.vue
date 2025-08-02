<template>
  <div class="search-bar">
    <input
        type="text"
        v-model="searchQuery"
        placeholder="搜索文章..."
        @input="handleInput"
        @keyup.enter="search"
    >
    <button @click="search">
      <i class="fas fa-search"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: 'SearchBar',
  data() {
    return {
      searchQuery: ''
    }
  },
  methods: {
    handleInput() {
      // 可以添加防抖功能
      this.$emit('input', this.searchQuery);
    },
    search() {
      this.$emit('search', this.searchQuery.trim());
    }
  }
}
</script>

<style scoped>
.search-bar {
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.search-bar input {
  flex: 1;
  border: none;
  padding: 15px 25px;
  font-size: 1.1rem;
  outline: none;
}

.search-bar button {
  width: 60px;
  background: var(--primary);
  border: none;
  color: white;
  cursor: pointer;
  transition: var(--transition);
  font-size: 1.2rem;
}

.search-bar button:hover {
  background: var(--secondary);
}
</style>