import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:3001',
  timeout:5000
})

// const request = axios.create({
//   baseURL: '/api',   // 代理路径
//   timeout: 5000
// })

export default request