<script setup>
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goList = () => {
  console.log(route, router)
  router.push('/list')
}
</script>

<template>
  <div>app</div>
  <button @click="$router.push('/home')">home</button>
  <button @click="goList">list</button>
</template>

<style scoped></style>
