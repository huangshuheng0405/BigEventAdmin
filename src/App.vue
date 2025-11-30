<script setup>
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goList = () => {
  console.log(route, router)
  router.push('/list')
}

import { useUserStore } from './stores/index'
const userStore = useUserStore()
</script>

<template>
  <router-view></router-view>
  <hr />
  <hr />
  <hr />
  <hr />

  <div>app</div>
  <el-button @click="$router.push('/home')">home</el-button>
  <el-button @click="goList">list</el-button>
  <el-button type="primary">Primary</el-button>
  <el-button type="success">Success</el-button>

  <p>{{ userStore.token }}</p>
  <el-button @click="userStore.setToken('huangsh')">login</el-button>
  <el-button @click="userStore.removeToken">logout</el-button>
</template>

<style scoped></style>
