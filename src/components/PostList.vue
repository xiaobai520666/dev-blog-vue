<!-- src/components/PostList.vue -->
<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const posts = ref([]);

onMounted(async () => {
    try {
        const response = await axios.get('http://localhost:8000/api/posts/');
        posts.value = response.data;
    } catch (error) {
        console.error('Failed to fetch posts:', error);
    }
});
</script>

<template>
    <div class="container">
        <h1>文章列表</h1>
        <ul>
            <li v-for="post in posts" :key="post.id">
                {{ post.title }} - {{ post.body }}
            </li>
        </ul>
    </div>
</template>

<style scoped>
.container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}
</style>