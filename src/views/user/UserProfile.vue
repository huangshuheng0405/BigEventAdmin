<script setup>
import PageContainer from '@/components/PageContainer.vue'
import { reactive, ref } from 'vue'
// import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/index.js'
import { userUpdateInfoService } from '@/api/user.js'

// 1. 获取 Form 实例引用，用于后续调用 validate 方法
const ruleFormRef = ref(null)
// 无需响应式 所以直接解构即可
const {
  user: { nickname, email, username, id },
  getUser
} = useUserStore()

// 2. 定义表单数据
const ruleForm = reactive({
  username, // 模拟初始值，因为是禁用的
  nickname,
  email,
  id
})

// 3. 定义校验规则
const rules = reactive({
  // 不需要校验 username，因为它是禁用的且不可修改

  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 10, message: '昵称长度必须在 2 到 10 个字符之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式 (例如: abc@example.com)', trigger: ['blur', 'change'] }
  ]
})

// 4. 提交表单逻辑
const submitForm = async (formEl) => {
  if (!formEl) return

  // 验证表单
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('提交的数据:', ruleForm)
      ElMessage.success('信息修改成功！')
      // 在这里调用你的 API 接口，例如：
      // updateUserApi(ruleForm).then(...)
      userUpdateInfoService(ruleForm)
      // 前端重新获取数据
      getUser()
    } else {
      console.log('校验失败:', fields)
      ElMessage.error('请检查输入项是否正确')
      return false
    }
  })
}

// 5. 重置表单逻辑 (可选)
const resetForm = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<template>
  <page-container title="基本资料">
    <div class="user-profile-form">
      <el-form ref="ruleFormRef" :model="ruleForm" :rules="rules" label-width="100px" status-icon style="max-width: 460px">
        <el-form-item label="登录名称" prop="username">
          <el-input v-model="ruleForm.username" disabled placeholder="系统自动生成" />
        </el-form-item>

        <el-form-item label="用户昵称" prop="nickname">
          <el-input v-model="ruleForm.nickname" placeholder="请输入2-10位昵称" clearable />
        </el-form-item>

        <el-form-item label="用户邮箱" prop="email">
          <el-input v-model="ruleForm.email" placeholder="请输入邮箱地址" clearable />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm(ruleFormRef)"> 提交修改 </el-button>
          <el-button @click="resetForm(ruleFormRef)">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </page-container>
</template>

<style scoped></style>
