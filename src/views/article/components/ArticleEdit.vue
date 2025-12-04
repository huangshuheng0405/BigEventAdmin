<script setup>
import { ref } from 'vue'
import ChannelSelect from '@/views/article/components/ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { articlePublishService, articleGetDetailService, articleEditService } from '@/api/article.js'
import { baseURL } from '@/utils/request.js'
import { imageUrlToFile } from '@/utils/toFile.js'
// 控制抽屉显示隐藏
const visibleDrawer = ref(false)
// 默认数据
const defaultForm = {
  title: '', // 标题
  cate_id: '', // 分类id
  cover_img: '', // 封面图片  file 对象
  content: '', // string 内容
  state: '' // 状态
}
// imgUrl用来预览
const imgUrl = ref('')
const onSelectFile = (uploadFile) => {
  // console.log(uploadFile)
  imgUrl.value = URL.createObjectURL(uploadFile.raw)
  formModel.value.cover_img = uploadFile.raw
}
const formModel = ref({
  ...defaultForm
})
const editRef = ref()
const open = async (row) => {
  visibleDrawer.value = true // 显示抽屉
  // console.log(row, 'open')
  if (row.id) {
    // 需要基于id
    // 发送请求 获取编辑对应的详情数据 进行回显
    const res = await articleGetDetailService(row.id)
    // console.log(res.data)
    formModel.value = res.data.data
    imgUrl.value = baseURL + formModel.value.cover_img
    // 后台要的是 file 格式的 将网络图片 转成file格式
    // 网络图片转成file对象
    formModel.value.cover_img = await imageUrlToFile(imgUrl.value, formModel.value.cover_img)
  } else {
    formModel.value = {
      // 基于默认数据 重置formModel
      ...defaultForm
    }
    // 这里重置了表单数据 但是 图片上传没有重置 以及富文本编辑器
    imgUrl.value = ''
    editRef.value?.setHTML('')
    // console.log(formModel.value)
  }
}
// 发布文章
const emit = defineEmits(['success'])
const onPublish = async (state) => {
  formModel.value.state = state
  const fd = new FormData()
  for (let key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  // 判断编辑还是添加
  if (formModel.value.id) {
    // 编辑
    // console.log('edit')
    await articleEditService(fd)
    ElMessage.success('修改成功')
    emit('success', 'edit')
  } else {
    // 发布
    await articlePublishService(fd)
    ElMessage.success('添加成功')
    emit('success', 'add')
  }
  visibleDrawer.value = false
}

defineExpose({
  open
})
</script>

import ChannelSelect from './ChannelSelect.vue'

<template>
  <el-drawer v-model="visibleDrawer" :title="formModel.id ? '编辑文章' : '添加文章'" direction="rtl" size="50%">
    <!-- 发表文章表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select v-model="formModel.cate_id" style="width: 100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img">
        <!--  图片上传 -->
        <el-upload class="avatar-uploader" :show-file-list="false" :auto-upload="false" :on-change="onSelectFile">
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <quill-editor theme="snow" v-model:content="formModel.content" content-type="html" ref="editRef"></quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button @click="onPublish('已发布')" type="primary">发布</el-button>
        <el-button @click="onPublish('草稿')" type="info">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style scoped lang="scss">
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
