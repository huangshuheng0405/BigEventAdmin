<script setup>
import { articleGetChannelService } from '@/api/article.js'
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: [Number, String]
  }
})

const emit = defineEmits(['update:modelValue'])

const channelList = ref([])
const getChannelList = async () => {
  const res = await articleGetChannelService()
  // console.log(res)
  channelList.value = res.data.data
}
getChannelList()
</script>

<template>
  <el-select style="width: 150px" :modelValue="modelValue" @update:modelValue="emit('update:modelValue', $event)">
    <!--label 展示给用户 value 提交给后台的-->
    <el-option v-for="channel in channelList" :key="channel.id" :label="channel.cate_name" :value="channel.id"></el-option>
  </el-select>
</template>

<style scoped lang="scss"></style>
