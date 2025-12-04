<script setup>
import PageContainer from '@/components/PageContainer.vue'
import { ref } from 'vue'
// import { ElMessage } from 'element-plus'
import { userUpdatePasswordService } from '@/api/user.js'
import { useUserStore } from '@/stores/index.js'
import { useRouter } from 'vue-router'

// 1. 获取 Form 实例
const formRef = ref(null)

// 2. 定义表单数据 (严格按照要求使用 ref)
const pwdForm = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: ''
})

// ================= 自定义校验逻辑 =================

// 校验规则：新密码不能与原密码相同
const validateNewPwd = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入新密码'))
  } else if (value === pwdForm.value.old_pwd) {
    callback(new Error('新密码不能与原密码相同'))
  } else {
    // 如果确认密码不为空，触发确认密码的校验（为了处理用户先输确认密码再改新密码的情况）
    if (pwdForm.value.re_pwd !== '') {
      if (!formRef.value) return
      formRef.value.validateField('re_pwd')
    }
    callback()
  }
}

// 校验规则：确认密码必须与新密码一致
const validateRePwd = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== pwdForm.value.new_pwd) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

// ================= 表单规则配置 =================

const rules = {
  old_pwd: [
    { required: true, message: '请输入原密码', trigger: 'blur' },
    { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' }
  ],
  new_pwd: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' },
    // 绑定自定义校验
    { validator: validateNewPwd, trigger: 'blur' }
  ],
  re_pwd: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' },
    // 绑定自定义校验
    { validator: validateRePwd, trigger: 'blur' }
  ]
}

// ================= 按钮事件 =================
const userStore = useUserStore()
const router = useRouter()
const submitForm = async (formEl) => {
  if (!formEl) return

  await formEl.validate(async (valid) => {
    if (valid) {
      console.log('提交的数据:', pwdForm.value)
      // TODO: 在此处调用后端接口
      await userUpdatePasswordService(pwdForm.value)
      ElMessage.success('密码修改成功')
      // 退出重新登录 情况本地存储token
      userStore.setToken('')
      userStore.setUser({})
      router.push('/login')
    } else {
      ElMessage.error('请检查输入项')
      return false
    }
  })
}

const resetForm = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<template>
  <page-container title="重置密码">
    <div class="password-change-container">
      <el-form ref="formRef" :model="pwdForm" :rules="rules" label-width="100px" status-icon style="max-width: 460px">
        <el-form-item label="原密码" prop="old_pwd">
          <el-input v-model="pwdForm.old_pwd" type="password" placeholder="请输入原密码" show-password />
        </el-form-item>

        <el-form-item label="新密码" prop="new_pwd">
          <el-input v-model="pwdForm.new_pwd" type="password" placeholder="请输入新密码" show-password />
        </el-form-item>

        <el-form-item label="确认密码" prop="re_pwd">
          <el-input v-model="pwdForm.re_pwd" type="password" placeholder="请再次输入新密码" show-password />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm(formRef)">修改密码</el-button>
          <el-button @click="resetForm(formRef)">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </page-container>
</template>

<style scoped></style>
