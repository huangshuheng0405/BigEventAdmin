<script setup>
import PageContainer from '@/components/PageContainer.vue'
import { Plus, Upload } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { useUserStore } from '@/stores/index.js'
import { userUpdateAvatarService } from '@/api/user.js'

const userStore = useUserStore()
const imageUrl = ref(userStore.user.user_pic)
const uploadRef = ref()
// 选择图片
const onSelect = (uploadFile) => {
  // console.log(uploadFile)
  // imageUrl.value = URL.createObjectURL(uploadFile.raw)
  // 基于 filereder 读取图片做预览
  const reader = new FileReader()
  reader.readAsDataURL(uploadFile.raw)
  reader.onload = () => {
    imageUrl.value = reader.result
    // console.log(reader.result)
  }
}
// 更新头像
const onUpdateAvatar = async () => {
  await userUpdateAvatarService(imageUrl.value)
  // userStore 重新获取用户信息
  userStore.getUser()
  ElMessage.success('头像更新成功')
}
</script>

<template>
  <page-container title="更换头像">
    <el-upload class="avatar-uploader" :show-file-list="false" :auto-upload="false" ref="uploadRef" :on-change="onSelect">
      <img v-if="imageUrl" :src="imageUrl" class="avatar" />
      <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
    </el-upload>
    <br />
    <el-button type="primary" :icon="Plus" @click="uploadRef.$el.querySelector('input').click()">选择图片</el-button>
    <el-button type="success" :icon="Upload" @click="onUpdateAvatar">上传头像</el-button>
  </page-container>
</template>

<style scoped>
.avatar-uploader :deep(.avatar) {
  width: 178px;
  height: 178px;
  display: block;
}
.avatar-uploader :deep(.el-upload) {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader :deep(.el-upload:hover) {
  border-color: var(--el-color-primary);
}

:deep(.el-icon.avatar-uploader-icon) {
  font-size: 28px;
  color: #8c939d;
  width: 224px;
  height: 224px;
  text-align: center;
}
</style>
