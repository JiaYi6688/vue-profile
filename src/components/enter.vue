<template>
  <div class="personal-page">
    <!-- 半透明遮罩层 -->
    <div class="overlay"></div>

    <!-- 导航栏 -->
    <nav class="nav">
      <div class="logo">
        <img src="@/assets/logo.jpg" alt="logo" />
      </div>
      <div class="des">个人<span>简介</span></div>
      <ul class="menu">
        <li><router-link to="/">首页</router-link></li>
        <li><router-link to="/index">个人简历</router-link></li>
        <li><router-link to="/manager">简历管理</router-link></li>
        <li class="welcome-text">The harder you work, the luckier you get!</li>
      </ul>
    </nav>

    <!-- 主体内容 -->
    <div class="container">
      <img src="@/assets/logo3.jpg" alt="头像" class="avatar" />
      <h1 class="title">怡——怡</h1>
      <p class="desc">别管我今天是谁，我想成为一个更好的自己。</p>
      <div class="btn-group">
        <button class="btn" @click="goTo('/index')">关于我</button>
        <!-- ✅ 进入按钮 绑定跳转到 index.vue -->
        <button class="btn" @click="goTo('/index')">进入</button>
        <button class="btn" @click="goTo('/index')">更多</button>
      </div>

      <!-- 装饰元素 -->
      <div class="decor decor-1"></div>
      <div class="decor decor-2"></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
// 路由跳转
const router = useRouter()
const goTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "微软雅黑", sans-serif;
}

.personal-page {
  min-height: 100vh;
  background-image: url("@/assets/背景8.jpg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  color: #333;
}

/* 半透明遮罩层 */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.7);
  z-index: 0;
}

/* 导航栏 */
.nav {
  background-color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 0 20px;
}

.nav .logo img {
  width: 70px;
  height: 70px;
  margin-left: 30px;
}

.des {
  font-size: 1.8rem;
  font-weight: bold;
  color: #333;
}

.des span {
  color: pink;
}

.welcome-text {
  color: #888;
  font-size: 0.8rem;
  font-style: italic;
  margin-left: 40px;
}

.nav .menu {
  list-style: none;
  display: flex;
}

.nav .menu li {
  margin-left: 30px;
}

.nav .menu li a {
  text-decoration: none;
  color: #333;
  font-size: 16px;
  transition: all 0.3s ease;
  position: relative;
}

.nav .menu li a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -5px;
  left: 0;
  background-color: #e91e63;
  transition: width 0.3s ease;
}

.nav .menu li a:hover {
  color: #e91e63;
}

.nav .menu li a:hover::after {
  width: 100%;
  }

/* 主体卡片 */
.container {
  max-width: 800px;
  margin: 50px auto;
  padding: 40px;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 15px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.1);
  text-align: center;
  position: relative;
  animation: fadeIn 0.8s ease forwards;
  opacity: 0;
  transform: translateY(20px);
  z-index: 10;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.container .avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin-bottom: 25px;
  border: 5px solid #f8d7e0;
  box-shadow: 0 0 15px rgba(233, 30, 99, 0.2);
  transition: transform 0.5s ease;
}

.container .avatar:hover {
  transform: scale(1.05);
}

.container .title {
  font-size: 32px;
  margin-bottom: 15px;
  color: #e91e63;
  letter-spacing: 0.5px;
}

.container .desc {
  font-size: 18px;
  margin-bottom: 40px;
  color: #666;
  line-height: 1.6;
}

.btn-group {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.btn {
  display: inline-block;
  padding: 12px 30px;
  background: linear-gradient(135deg, #f8d7e0 0%, #e91e63 100%);
  border: none;
  border-radius: 30px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);
  position: relative;
  overflow: hidden;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgba(233, 30, 99, 0.4);
  color: #000;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: all 0.6s ease;
}

.btn:hover::before {
  left: 100%;
}

/* 装饰 */
.decor {
  position: absolute;
  width: 60px;
  height: 60px;
  background-color: rgba(248, 215, 224, 0.6);
  border-radius: 50%;
  z-index: -1;
}

.decor-1 {
  top: -30px;
  right: 50px;
  animation: float 6s ease-in-out infinite;
}

.decor-2 {
  bottom: -20px;
  left: 40px;
  animation: float 8s ease-in-out 1s infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

/* 响应式 */
@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    padding: 15px;
  }

  .nav .menu {
    margin-top: 15px;
  }

  .nav .menu li {
    margin: 0 15px;
  }

  .container {
    margin: 30px 15px;
    padding: 30px 20px;
  }

  .container .title {
    font-size: 28px;
  }

  .container .desc {
    font-size: 16px;
  }

  .btn {
    padding: 10px 25px;
  }
}
</style>