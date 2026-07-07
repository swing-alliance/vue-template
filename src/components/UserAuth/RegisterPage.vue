<template>
  <div class="register-container">
    <el-card class="register-card">
      <template #header>
        <h2 class="register-title">新用户注册</h2>
      </template>

      <el-form 
        ref="registerFormRef" 
        :model="registerForm" 
        :rules="registerRules" 
        label-width="0px"
      >
        <el-form-item prop="username">
          <el-input 
            v-model="registerForm.username" 
            placeholder="请输入用户名"
            prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input 
            v-model="registerForm.password" 
            type="password" 
            placeholder="请输入密码" 
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>

        <el-form-item prop="confirmPassword">
          <el-input 
            v-model="registerForm.confirmPassword" 
            type="password" 
            placeholder="请再次输入密码" 
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleRegister"
          />
        </el-form-item>

        <el-form-item>
          <el-button 
            type="primary" 
            class="register-button" 
            :loading="loading" 
            @click="handleRegister"
          >
            {{ loading ? '注册中...' : '注 册' }}
          </el-button>
        </el-form-item>

        <div class="register-footer">
          <span class="text">已有账号？</span>
          <el-link type="primary" :underlined="false" @click="goToLogin">立即登录</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register } from '@/api/api' // 💡 确保你在 api.ts 里导出了 register 方法

const router = useRouter()
const registerFormRef = ref()
const loading = ref(false)

// 1. 数据绑定结构
const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

// 2. 💡 核心：自定义验证函数 —— 校验两次密码是否一致
const validateConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入密码不一致，请重新输入'))
  } else {
    callback() // 校验通过
  }
}

// 3. 表单验证规则
const registerRules = reactive({
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { min: 6, message: '密码不能少于 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '确认密码不能为空', trigger: 'blur' },
    // 💡 引入自定义的校验器
    { validator: validateConfirmPassword, trigger: 'blur' } 
  ]
})

// 4. 点击注册的处理函数
const handleRegister = () => {
  if (!registerFormRef.value) return
  registerFormRef.value.validate(async (valid: boolean) => {
    if (!valid) return // 校验未通过（比如两次密码不一致），直接被拦截
    
    loading.value = true
    try {
      // 发送注册请求给 Java 后端
      // 注意：发送给后端的请求体通常只需要 username 和 password，不需要发 confirmPassword
      await register({
        username: registerForm.username,
        password: registerForm.password
      })
      
      ElMessage.success('注册成功，正在跳转到登录页...')
      
      // 延迟 1.5 秒跳转，给用户看一眼成功提示
      setTimeout(() => {
        router.push('/login')
      }, 1500)
      
    } catch (error: any) {
      ElMessage.error(error.message || '注册失败')
    } finally {
      loading.value = false 
    }
  })
}

// 5. 跳转回登录页
const goToLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background-color: #f5f7fa;
}
.register-card {
  width: 400px;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.register-title {
  margin: 0;
  text-align: center;
  color: #303133;
  font-size: 22px;
}
.register-button {
  width: 100%;
  margin-top: 10px;
}
.register-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 14px;
  font-size: 13px;
}
.register-footer .text {
  color: #606266;
  margin-right: 4px;
}
</style>