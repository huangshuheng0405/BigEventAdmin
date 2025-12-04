<script setup>
// 因为element plus 把component里组件自动导进来 不用下面这句也可以
import PageContainer from '@/components/PageContainer.vue'
import { ref } from 'vue'
import { articleGetChannelService, articleDeleteChannelService } from '@/api/article.js'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from '@/views/article/components/ChannelEdit.vue'

const channelList = ref([])

const loading = ref(false)

const dialog = ref()

// 获取分类列表
const getChannelList = async () => {
  loading.value = true
  const res = await articleGetChannelService()
  // console.log(res, 'channelList')
  channelList.value = res.data.data
  // channelList.value = []
  loading.value = false
  // console.log(channelList)
}
getChannelList()
// 点击删除按钮

const onDeleteChannel = async (row) => {
  // console.log(row)
  await ElMessageBox.confirm('Are you sure you want to delete this category information?', 'Tips', {
    type: 'warning',
    confirmButtonText: 'Confirm',
    cancelButtonText: 'Cancel'
  })
  await articleDeleteChannelService(row.id)
  ElMessage.success('Delete success')
  getChannelList()
}
// 点击编辑按钮
const onEditChannel = (row) => {
  // console.log(row)
  dialog.value.open(row)
  // console.log(dialog.value)
}
// 点击添加
const onAddChannel = () => {
  dialog.value.open({})
}
// 重新渲染列表
const onSuccess = () => {
  getChannelList()
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button @click="onAddChannel">添加分类</el-button>
    </template>

    <el-table :data="channelList" style="width: 100%" v-loading="loading">
      <el-table-column label="序号" width="100" type="index"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="150">
        <!-- row 是 channelList 的一项 $index 下标-->
        <template #default="{ row, $index }">
          <el-button type="primary" :icon="Edit" @click="onEditChannel(row, $index)" circle plain></el-button>
          <el-button type="danger" :icon="Delete" @click="onDeleteChannel(row, $index)" circle plain></el-button>
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="没有数据"></el-empty>
      </template>
    </el-table>

    <channel-edit ref="dialog" @success="onSuccess"></channel-edit>
  </page-container>
</template>

<style lang="scss" scoped></style>
