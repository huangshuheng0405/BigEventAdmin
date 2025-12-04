<script setup>
import { ref } from 'vue'
import { articleEditChannelService, articleAddChannelService } from '@/api/article.js'
const dialogVisible = ref(false)
const formModel = ref({
  cate_name: '',
  cate_alias: ''
})
const formRef = ref()
const rules = {
  cate_name: [
    {
      required: true,
      message: 'Please input the category name',
      triggered: 'blur'
    },
    {
      pattern: /^\S{1,10}$/,
      message: 'Category names must be 1-10 non-empty characters.',
      triggered: 'blur'
    }
  ],
  cate_alias: [
    {
      required: true,
      message: 'Please input the category alias',
      triggered: 'blur'
    },
    {
      pattern: /^[a-zA-Z0-9]{1,15}$/,
      message: 'Category alias must be 1-15 non-empty characters or number.',
      triggered: 'blur'
    }
  ]
}
// 组件对外暴露一个方法 open,  基于 open 的参数，初始化表单数据，并判断区分是添加 还是 编辑
//
// 1. open({ })                   =>  添加操作，添加表单初始化无数据
// 2. open({ id: xx,  ...  })  =>  编辑操作，编辑表单初始化需回显
const open = (row) => {
  // console.log(row)
  dialogVisible.value = true
  formModel.value = { ...row }
}

const emit = defineEmits(['success'])
const onSubmit = async () => {
  await formRef.value.validate()
  const idEdit = formModel.value.id
  if (idEdit) {
    // console.log(formModel.value)
    await articleEditChannelService(formModel.value)
    ElMessage.success('Edit success')
    // console.log('edit success')
  } else {
    await articleAddChannelService(formModel.value)
    ElMessage.success('Add success')
  }
  dialogVisible.value = false
  emit('success') // 通知父组件重新渲染列表
}

// 向外暴露方法
defineExpose({
  open
})
</script>

<template>
  <el-dialog v-model="dialogVisible" :title="formModel.id ? 'Edit' : 'Add'" width="30%">
    <el-form :model="formModel" label-width="120px" style="padding-right: 30px" :rules="rules" ref="formRef">
      <el-form-item label="category name" prop="cate_name" :label-position="'left'">
        <el-input placeholder="Please input the category name" v-model="formModel.cate_name"></el-input>
      </el-form-item>
      <el-form-item label="category alias" prop="cate_alias" :label-position="'left'">
        <el-input placeholder="Please input the category alias" v-model="formModel.cate_alias"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="onSubmit">Confirm</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss">
:deep(.el-form-item__label) {
  white-space: nowrap;
}
</style>
