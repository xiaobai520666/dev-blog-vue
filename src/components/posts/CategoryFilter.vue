<template>
  <div class="category-filter">
    <div class="filter-header">
      <h3>文章分类</h3>
      <button v-if="selectedCategory" @click="resetFilter" class="reset-btn">
        重置
      </button>
    </div>

    <div class="categories">
      <button
          v-for="category in categories"
          :key="category.id"
          class="category-btn"
          :class="{ active: selectedCategory === category.id }"
          @click="selectCategory(category.id)"
      >
        {{ category.name }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CategoryFilter',
  props: {
    categories: {
      type: Array,
      required: true
    },
    selectedCategory: {
      type: Number,
      default: null
    }
  },
  methods: {
    selectCategory(categoryId) {
      this.$emit('filter', categoryId);
    },
    resetFilter() {
      this.$emit('reset');
    }
  }
}
</script>

<style scoped>
.category-filter {
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: var(--shadow);
  margin-bottom: 30px;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filter-header h3 {
  font-size: 1.2rem;
  color: var(--dark);
}

.reset-btn {
  background: none;
  border: none;
  color: var(--primary);
  font-size: 0.9rem;
  cursor: pointer;
  padding: 5px;
}

.reset-btn:hover {
  text-decoration: underline;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.category-btn {
  padding: 8px 15px;
  background: #f5f7fa;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: var(--transition);
  font-size: 0.9rem;
}

.category-btn:hover {
  background: #eaeef5;
}

.category-btn.active {
  background: var(--primary);
  color: white;
}
</style>