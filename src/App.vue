<template>
  <div id="app">
    <nav>
      <router-link to="/login">去登录页</router-link>
    </nav>

    <router-view />
  </div>
</template>

<style scoped>
nav {
  padding: 20px;
  background-color: #fff;
  border-bottom: 1px solid #ddd;
}
</style>