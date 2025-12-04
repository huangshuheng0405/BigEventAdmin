<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { userLoginService, userRegisterService } from '@/api/user'
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'
// import { ElMessage } from 'element-plus'
const form = ref()
const isRegister = ref(false)

// register 整个用于提交的form对象
const formModel = ref({
  username: '',
  password: '',
  repassword: ''
})
// 整个表单的校验规则
const rules = {
  username: [
    {
      required: true,
      message: 'Please input the username',
      trigger: 'change'
    },
    {
      min: 5,
      max: 10,
      message: 'username must be 5-10 character long',
      trigger: 'change'
    }
  ],
  password: [
    {
      required: true,
      message: 'Please input the password',
      trigger: 'change'
    },
    {
      pattern: /^\S{6,15}$/,
      message: 'password must be 6-15 character long and not empty',
      trigger: 'change'
    }
  ],
  repassword: [
    {
      required: true,
      message: 'Please input the password',
      trigger: 'change'
    },
    {
      pattern: /^\S{6,15}$/,
      message: 'password must be 6-15 character long and not empty',
      trigger: 'change'
    },
    {
      validator: (rules, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('The two passwords do not match'))
        } else {
          callback() // 校验成功也要callback
        }
      },
      trigger: 'blur'
    }
  ]
}
// 预校验
const register = async () => {
  await form.value.validate()
  await userRegisterService(formModel.value)
  // ElMessage.success('注册成功')
  console.log('register success')
  isRegister.value = false
}
const userStore = useUserStore()
const router = useRouter()
// 登录
const login = async () => {
  await form.value.validate()
  const res = await userLoginService(formModel.value)
  // console.log(res, 'login')
  userStore.setToken(res.data.token)
  router.push('/')
}
// 切换界面的时候 重置表单数据
watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: ''
  }
})
</script>

<template>
  <!-- el-roww表示一行 一行24份 -->
  <!-- el-col表示列 -->
  <!-- :span="12" 代表在一行中 占两份  -->
  <!-- :offset="3" 离左侧margin份数 -->
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- register -->
      <el-form ref="form" size="large" autocomplete="off" v-if="isRegister" :model="formModel" :rules="rules">
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input :prefix-icon="Lock" type="password" placeholder="请输入密码" v-model="formModel.password"></el-input>
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input :prefix-icon="Lock" type="password" placeholder="请输入再次密码" v-model="formModel.repassword"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="register"> 注册 </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false"> ← 返回 </el-link>
        </el-form-item>
      </el-form>

      <!-- login -->
      <el-form ref="form" size="large" autocomplete="off" v-else :model="formModel" :rules="rules">
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input :prefix-icon="User" placeholder="请输入用户名" v-model="formModel.username"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input name="password" :prefix-icon="Lock" type="password" placeholder="请输入密码" v-model="formModel.password"></el-input>
        </el-form-item>
        <!-- <el-form-item>
          <el-input :prefix-icon="View" placeholder="test"></el-input>
        </el-form-item> -->

        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false"> 忘记密码？ </el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="login"> 登录 </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true"> 注册 → </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;
  .bg {
    background:
      url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;
    .title {
      margin: 0 auto;
    }
    .button {
      width: 100%;
    }
    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
