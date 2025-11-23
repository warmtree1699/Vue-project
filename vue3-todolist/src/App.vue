<template>
  <nav class="nav-list">
    <router-link to="/" class="nav-item">Home</router-link>
    <router-link to="/about" class="nav-item">About</router-link>
    <router-link to="/Todo" class="nav-item">Todo List</router-link>
    <router-link to="/Test" class="nav-item">Test Todo list</router-link>
  </nav>
  <img src="/public/vite.svg" alt="" />
  <router-view></router-view>
</template>

<style scoped>
.nav-list {
  display: flex;
  gap: 36px;
}

.nav-list .nav-item {
  color: #fff;
  font-size: 36px;
}

.nav-list .nav-item:hover {
  color: #3f3fc9;
}
</style>