import axios from 'axios'

// 1. 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // 自动读取上面配置的域名
  timeout: 5000 // 超时时间
})

// 2. 请求拦截器（纯净版：不再携带 Token）
service.interceptors.request.use(
  config => {
    return config
  },
  error => Promise.reject(error)
)

// 3. 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    if (res && res.code !== 200) {
      alert(res.message || '错误')
      return Promise.reject(new Error(res.message || 'Error'))
    }
    return res 
  },
  error => {
    console.log('网络或业务错误:', error)
    // 从 error.response.data 中捞出后端返回的 Result 快递盒
    if (error.response && error.response.data) {
      const res = error.response.data // 这就是你的 {"code":401,"message":"登录失败...","data":null}
      if (res.message) {
        return Promise.reject(new Error(res.message))
      }
    }
    alert('网络连接异常，请稍后再试')
    return Promise.reject(error)
  }
)

export default service