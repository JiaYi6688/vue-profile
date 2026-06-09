<template>
  <div class="home-page" v-if="!loading">
    <!-- 导航栏 -->
    <nav>
      <div class="container nav-container">
        <div class="logo"><img :src="logoImg" alt="logo" /></div>
        <div class="des">个人<span>简介</span></div>
        <ul class="nav-links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/index">个人简历</router-link></li>
          <li><router-link to="/manager">简历管理</router-link></li>
          <li class="welcome-text">✨ 越努力，越幸运 ✨</li>
        </ul>
      </div>
    </nav>

    <!-- 轮播图 -->
    <div class="banner-container" @mouseenter="pauseCarousel" @mouseleave="startCarousel">
      <div
        v-for="(slide, idx) in slides"
        :key="idx"
        class="banner-slide"
        :class="{ active: currentIndex === idx }"
        :style="{ backgroundImage: `url(${slide})` }"
      ></div>
      <div class="banner-nav">
        <div class="nav-btn prev" @click="prevSlide"><i class="fas fa-chevron-left"></i></div>
        <div class="nav-btn next" @click="nextSlide"><i class="fas fa-chevron-right"></i></div>
      </div>
      <div class="banner-dots">
        <div
          v-for="(dot, idx) in slides"
          :key="idx"
          class="dot"
          :class="{ active: currentIndex === idx }"
          @click="goToSlide(idx)"
        ></div>
      </div>
    </div>

    <!-- 关于我区域 -->
    <div class="about-wrapper">
      <div class="container">
        <div class="info-header">
          <h2 class="section-title">关于我</h2>
          <button class="edit-btn" @click="openEditModal"><i class="fas fa-edit"></i> 编辑资料</button>
        </div>
        <div class="about-grid">
          <!-- 左侧个人信息卡片 -->
          <div class="info-card">
            <img :src="profile.avatar || avatarImg" alt="贾怡头像" class="info-avatar" />
            <h3>{{ profile.name }}</h3>
            <div class="info-tag"><i class="fas fa-code"></i> {{ personalInfo.title }}</div>

            <div class="info-detail-grid">
              <div class="info-detail-item"><i class="fas fa-venus-mars"></i> <span><span class="info-label">性别：</span><strong>{{ profile.gender || '保密' }}</strong></span></div>
              <div class="info-detail-item"><i class="fas fa-calendar-alt"></i> <span><span class="info-label">年龄：</span><strong>{{ profile.age || '—' }}</strong></span></div>
              <div class="info-detail-item"><i class="fas fa-graduation-cap"></i> <span><span class="info-label">学历：</span><strong>{{ profile.degree || '—' }}</strong></span></div>
              <div class="info-detail-item"><i class="fas fa-calendar-check"></i> <span><span class="info-label">毕业时间：</span><strong>{{ profile.graduationDate || '—' }}</strong></span></div>
            </div>
            
            <div class="info-detail-item"><i class="fas fa-school"></i> <span><span class="info-label">学校：</span><strong>{{ profile.school }}</strong></span></div>
            <div class="info-detail-item"><i class="fas fa-laptop-code"></i> <span><span class="info-label">专业：</span><strong>{{ profile.major || '—' }}</strong></span></div>
            <div class="info-detail-item"><i class="fas fa-phone-alt"></i> <span><span class="info-label">电话：</span><strong>{{ profile.phone }}</strong></span></div>
            <div class="info-detail-item"><i class="fas fa-envelope"></i> <span><span class="info-label">邮箱：</span><strong>{{ profile.email }}</strong></span></div>
            <div class="info-detail-item"><i class="fas fa-map-marker-alt"></i> <span><span class="info-label">所在地：</span><strong>{{ profile.location }}</strong></span></div>
          </div>

          <!-- 右侧小怡介绍 -->
          <div class="intro-card">
            <div class="sub-title">
              <i class="fas fa-feather-alt"></i> {{ personalInfo.introTitle }}
            </div>
            <div class="hello-text" style="white-space: pre-wrap;">
              {{ personalInfo.introduction }}
            </div>
            <div class="signature">
              {{ personalInfo.signature }}
            </div>
          </div>
        </div>

        <!-- 选项卡切换 -->
        <div class="subpage-nav">
          <button @click="activeTab = 'skills'" :class="['tab-btn', { active: activeTab === 'skills' }]">专业技能</button>
          <button @click="activeTab = 'experience'" :class="['tab-btn', { active: activeTab === 'experience' }]">教育 & 经历</button>
        </div>
        <div class="subpage-content">
          <Skills
            v-if="activeTab === 'skills'"
            :skills-data="skills"
            @update-skill-level="updateSkillLevel"
          />
          <Experience
            v-else-if="activeTab === 'experience'"
            :experiences-data="experiences"
            @toggle-detail="handleToggleDetail"
          />
        </div>

        <!-- 我的荣誉 -->
        <div class="honor-section">
          <div class="honor-title"><i class="fas fa-medal"></i> 我的荣誉 · 高光时刻</div>
          <div class="photo-wall">
            <div v-for="(item, idx) in honorList" :key="item.id" class="photo-item">
              <img 
                :src="item.img || getDefaultHonorImage(idx)" 
                :alt="item.title" 
                @error="handleImageError"
              />
              <div class="photo-caption">{{ item.caption }}</div>
            </div>
          </div>
          <p class="honor-summary"><i class="fas fa-trophy"></i> {{ honorSummary }}</p>
        </div>
      </div>
    </div>

    <!-- 底部 Footer -->
    <footer>
      <div class="container footer-container">
        <div class="footer-main">
          <div class="footer-brand">
            <h3>我的个人<span>网页</span></h3>
            <p>移动应用开发 · 筑梦前行</p>
          </div>
          <div class="footer-info">
            <div class="info-section">
              <p><i class="fas fa-map-marker-alt"></i> 河北省石家庄市裕华区槐安东路136号</p>
              <p><i class="fas fa-phone-alt"></i> 校办：0311-66771122</p>
            </div>
            <div class="info-section">
              <p><i class="far fa-envelope"></i> 邮箱：office@hbzyhj.edu.cn</p>
              <p><i class="fas fa-mail-bulk"></i> 邮编：050031</p>
            </div>
            <div class="qr-code">
              <img :src="qrCodeImg" alt="官方微信" @error="handleImageError" />
              <p>关注动态</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 {{ profile.name }} | 以梦为码，不负热爱</p>
        </div>
      </div>
    </footer>

    <!-- 编辑模态框（完善版，支持所有字段） -->
    <div v-if="modalVisible" class="modal-overlay" @click.self="closeModal">
      <div class="modal-container">
        <h3><i class="fas fa-user-edit"></i> 编辑资料</h3>
        <div class="modal-form">
          <div class="form-row">
            <div class="form-group half">
              <label>姓名</label>
              <input type="text" v-model="editForm.name" />
            </div>
            <div class="form-group half">
              <label>性别</label>
              <select v-model="editForm.gender">
                <option>男</option>
                <option>女</option>
                <option>保密</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group half">
              <label>年龄</label>
              <input type="number" v-model.number="editForm.age" />
            </div>
            <div class="form-group half">
              <label>手机号</label>
              <input type="tel" v-model="editForm.phone" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group half">
              <label>邮箱</label>
              <input type="email" v-model="editForm.email" />
            </div>
            <div class="form-group half">
              <label>学校</label>
              <input type="text" v-model="editForm.school" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group half">
              <label>所在地</label>
              <input type="text" v-model="editForm.location" />
            </div>
            <div class="form-group half">
              <label>毕业院校</label>
              <input type="text" v-model="editForm.graduationSchool" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group half">
              <label>学历</label>
              <input type="text" v-model="editForm.degree" />
            </div>
            <div class="form-group half">
              <label>专业</label>
              <input type="text" v-model="editForm.major" />
            </div>
          </div>
          <div class="form-group">
            <label>毕业时间</label>
            <input type="date" v-model="editForm.graduationDate" />
          </div>
          <div class="form-group">
            <label>职位</label>
            <input type="text" v-model="editForm.title" />
          </div>
          <div class="form-group">
            <label>个人简介</label>
            <textarea rows="3" v-model="editForm.bio"></textarea>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" @click="closeModal">取消</button>
          <button class="btn-save" @click="savePersonalInfo">保存</button>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="loading-container">
    <div class="loading-spinner"></div>
    <p>加载中...</p>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useResumeStore } from '@/stores/resume'
import { storeToRefs } from 'pinia'  // 新增：必须加
import Skills from './Skills.vue'
import Experience from './Experience.vue'

// 图片导入
import logoImg from '@/assets/logo.jpg'
import avatarImg from '@/assets/证件照片.jpg'
import qrCodeImg from '@/assets/二维码.jpg'
import banner1 from '@/assets/banner1.jpg'
import banner2 from '@/assets/banner2.jpg'
import banner3 from '@/assets/banner3.jpg'
import ry1 from '@/assets/ry1.jpg'
import ry2 from '@/assets/ry2.jpg'
import ry3 from '@/assets/ry3.jpg'
import ry4 from '@/assets/ry4.jpg'
import ry5 from '@/assets/ry5.jpg'

const store = useResumeStore()

// ==============================================
// ✅ 修复：保持响应式（这是最关键的 3 行）
// ==============================================
const { personalInfo, profile } = storeToRefs(store)
const skills = computed(() => store.skills)
const experiences = computed(() => store.experiences)
const honorList = computed(() => store.honorList)
const honorSummary = computed(() => store.honorSummary)

const defaultHonorImages = [ry1, ry2, ry3, ry4, ry5]
const getDefaultHonorImage = (idx) => defaultHonorImages[idx] || ry1

// 轮播图
const slides = ref([banner1, banner2, banner3])
const currentIndex = ref(0)
let timer = null
const nextSlide = () => { currentIndex.value = (currentIndex.value + 1) % slides.value.length }
const prevSlide = () => { currentIndex.value = (currentIndex.value - 1 + slides.value.length) % slides.value.length }
const goToSlide = (idx) => { currentIndex.value = idx }
const startCarousel = () => { if (timer) clearInterval(timer); if (slides.value.length) timer = setInterval(nextSlide, 5000) }
const pauseCarousel = () => { if (timer) { clearInterval(timer); timer = null } }

const loading = ref(true)

// 编辑模态框（完善）
const modalVisible = ref(false)
const editForm = reactive({
  name: '',
  gender: '',
  age: '',
  phone: '',
  email: '',
  school: '',
  location: '',
  graduationSchool: '',
  degree: '',
  major: '',
  graduationDate: '',
  title: '',
  bio: ''
})

const openEditModal = () => {
  // ✅ 修复：storeToRefs 需要加 .value
  editForm.name = profile.value.name
  editForm.gender = profile.value.gender
  editForm.age = profile.value.age
  editForm.phone = profile.value.phone
  editForm.email = profile.value.email
  editForm.school = profile.value.school
  editForm.location = profile.value.location
  editForm.graduationSchool = profile.value.school
  editForm.degree = profile.value.degree
  editForm.major = profile.value.major
  editForm.graduationDate = profile.value.graduationDate
  editForm.title = personalInfo.value.title
  editForm.bio = personalInfo.value.bio

  modalVisible.value = true
  window.addEventListener('keydown', handleEscKey)
}

const closeModal = () => {
  modalVisible.value = false
  window.removeEventListener('keydown', handleEscKey)
}
const handleEscKey = (e) => { if (e.key === 'Escape') closeModal() }

// 保存编辑
const savePersonalInfo = async () => {
  // ✅ 修复：赋值给 .value
  profile.value.name = editForm.name
  profile.value.gender = editForm.gender
  profile.value.age = editForm.age
  profile.value.phone = editForm.phone
  profile.value.email = editForm.email
  profile.value.school = editForm.school
  profile.value.location = editForm.location
  profile.value.degree = editForm.degree
  profile.value.major = editForm.major
  profile.value.graduationDate = editForm.graduationDate
  
  personalInfo.value.title = editForm.title
  personalInfo.value.bio = editForm.bio

  closeModal()
  await store.updateProfile(profile.value)
  await store.updatePersonalInfo(personalInfo.value)
  alert('保存成功！')
}

// 更新技能等级
const updateSkillLevel = async (index, newLevel) => {
  const newSkills = [...store.skills]
  newSkills[index].level = newLevel
  await store.updateSkills(newSkills)
}
// 处理经历折叠
const handleToggleDetail = async (idx, newState) => {
  const newExperiences = [...store.experiences]
  newExperiences[idx].showDetail = newState
  await store.updateExperiences(newExperiences)
}
const handleImageError = (e) => {
  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="%23e84393"%3E%3Cpath d="M4 4h16v16H4z"%3E%3C/path%3E%3C/svg%3E'
}
const activeTab = ref('skills')

onMounted(async () => {
  try {
    await store.fetchAllData()
  } catch (error) {
    console.error('数据加载失败', error)
  } finally {
    loading.value = false
    startCarousel()
  }
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
/* ========== 完整样式（含所有必要样式，无省略） ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Segoe UI', '微软雅黑', 'PingFang SC', Roboto, sans-serif;
  background: #f9f3f9;
}
.container {
  width: 1200px;
  max-width: 92%;
  margin: 0 auto;
}
nav {
  background: #fff;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.05);
  padding: 12px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.logo img { height: 48px; width: auto; border-radius: 12px; }
.des {
  font-size: 20px; font-weight: 700;
  background: linear-gradient(135deg, #e84393, #f7a1c4);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.des span { background: none; color: #e84393; }
.nav-links { display: flex; list-style: none; gap: 28px; align-items: center; flex-wrap: wrap; }
.nav-links a { text-decoration: none; color: #3b2c2f; font-weight: 500; transition: 0.2s; font-size: 15px; }
.nav-links a:hover { color: #e84393; }
.welcome-text {
  background: #ffe6ed; padding: 5px 14px; border-radius: 40px; font-size: 13px; color: #b34e6e; font-weight: 500;
}
.banner-container {
  width: 100%; height: 450px; position: relative; overflow: hidden;
  border-radius: 0 0 32px 32px; box-shadow: 0 8px 28px rgba(0,0,0,0.08);
}
.banner-slide {
  width: 100%; height: 100%; position: absolute; top:0; left:0;
  background-size: cover; background-position: center 30%; opacity: 0;
  transition: opacity 1.2s cubic-bezier(0.2,0.9,0.4,1);
}
.banner-slide.active { opacity: 1; }
.banner-nav {
  position: absolute; top: 50%; width: 100%; display: flex; justify-content: space-between;
  padding: 0 28px; transform: translateY(-50%); z-index: 12;
}
.nav-btn {
  width: 44px; height: 44px; background: rgba(255,245,240,0.8); backdrop-filter: blur(6px);
  border-radius: 60px; display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 20px; color: #e84393; transition: 0.2s;
}
.nav-btn:hover { background: #fff; transform: scale(1.03); }
.banner-dots {
  position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 12px; z-index: 12;
}
.dot { width: 10px; height: 10px; background: rgba(255,245,235,0.7); border-radius: 20px; cursor: pointer; transition: 0.2s; }
.dot.active { width: 28px; background: #e84393; }
.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.edit-btn {
  background: #e84393;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 40px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;
}
.edit-btn:hover { background: #c2185b; transform: scale(1.02); }
.about-wrapper { padding: 50px 0 20px; }
.section-title {
  text-align: center; font-size: 38px; font-weight: 700; color: #2c2e2f;
  margin-bottom: 16px; position: relative;
}
.section-title:after {
  content: ''; display: block; width: 68px; height: 4px;
  background: linear-gradient(90deg, #e84393, #ffb6c7);
  margin: 12px auto 0; border-radius: 4px;
}
.about-grid { display: flex; gap: 48px; margin-top: 20px; flex-wrap: wrap; }
.info-card {
  flex: 0 0 300px;
  background: #ffffffd9;
  backdrop-filter: blur(2px);
  border-radius: 44px;
  padding: 28px 24px 32px;
  box-shadow: 0 20px 35px -12px rgba(0,0,0,0.08);
  border: 1px solid rgba(232,67,147,0.15);
  text-align: left;
}
.info-avatar {
  width: 140px; height: 140px; border-radius: 50%; object-fit: cover;
  border: 4px solid #ffe2ec; margin-bottom: 18px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}
.info-card h3 {
  font-size: 24px;
  margin-bottom: 12px;
  text-align: center;
}
.info-tag {
  background: #ffeef3;
  display: block;
  width: fit-content;
  margin: 0 auto 24px auto;
  padding: 4px 16px;
  border-radius: 50px;
  font-size: 13px;
  color: #e84393;
  text-align: center;
}
.info-detail-item {
  margin: 14px 0;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px dashed #ffe0e8;
  padding-bottom: 10px;
}
.info-detail-item i {
  width: 24px;
  color: #e84393;
  font-size: 16px;
  text-align: center;
}
.info-label {
  color: #b83e79;
  font-weight: 500;
  margin-right: 4px;
}
.info-detail-item strong {
  font-weight: 600;
  color: #2c2e2f;
}
.info-detail-item span {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex-wrap: wrap;
}
.info-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 20px;
  margin: 16px 0 12px 0;
  border-top: 1px solid #ffe0e8;
  padding-top: 16px;
}
.info-detail-grid .info-detail-item {
  margin: 0;
  border-bottom: none;
  padding-bottom: 0;
  gap: 8px;
}
.intro-card {
  flex: 1;
  background: #fff;
  border-radius: 48px;
  padding: 38px 42px;
  box-shadow: 0 20px 35px -12px rgba(0,0,0,0.05);
  border: 1px solid rgba(232,67,147,0.1);
}
.sub-title {
  font-size: 32px; font-weight: 600;
  background: linear-gradient(125deg,#e84393,#f5a3bb);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hello-text {
  font-size: 18px;
  line-height: 1.75;
  margin: 24px 0 20px;
  text-align: justify;
}
.signature {
  font-size: 20px; text-align: right; margin-top: 28px; padding-top: 16px;
  border-top: 2px dashed #ffd9e4; font-family: 'KaiTi', cursive; color: #b34e6e;
}
.honor-section { padding: 30px 0 70px; }
.honor-title { font-size: 30px; font-weight: 600; text-align: center; margin-bottom: 42px; }
.honor-title i { color: #e84393; margin-right: 10px; }
.photo-wall { display: flex; flex-wrap: wrap; justify-content: center; gap: 28px; }
.photo-item { background: #fff; border-radius: 28px; padding: 12px; box-shadow: 0 12px 22px rgba(0,0,0,0.05); transition: transform 0.25s; }
.photo-item:hover { transform: translateY(-8px); }
.photo-item img { width: 160px; height: 160px; object-fit: cover; border-radius: 24px; }
.photo-caption { text-align: center; margin-top: 10px; font-size: 13px; color: #a55a74; }
.honor-summary { text-align: center; margin-top: 32px; background: #fff2f5; width: fit-content; margin-left: auto; margin-right: auto; padding: 8px 24px; border-radius: 60px; }
footer { background: #1e2a2e; color: #ece2e6; padding: 50px 0 28px; margin-top: 40px; }
.footer-main { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 30px; margin-bottom: 32px; align-items: center; }
.footer-brand h3 { font-size: 26px; }
.footer-brand span { color: #ffa7c1; }
.footer-info { display: flex; gap: 48px; flex-wrap: wrap; }
.info-section p { margin: 6px 0; font-size: 14px; }
.qr-code img { width: 85px; height: 85px; border-radius: 16px; border: 2px solid #ffb6c7; }
.footer-bottom { text-align: center; padding-top: 20px; border-top: 1px solid #3f555b; font-size: 13px; }
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-container {
  background: #fff;
  border-radius: 40px;
  padding: 28px 32px;
  width: 560px;
  max-width: 90%;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
}
.modal-container h3 {
  margin-bottom: 20px;
  color: #e84393;
}
.modal-form {
  max-height: 70vh;
  overflow-y: auto;
  padding-right: 8px;
}
.modal-form label {
  display: block;
  margin-top: 12px;
  font-weight: 500;
  color: #4e3f44;
  font-size: 14px;
}
.modal-form input,
.modal-form select,
.modal-form textarea {
  width: 100%;
  padding: 8px 12px;
  margin-top: 4px;
  border: 1px solid #ffccd9;
  border-radius: 20px;
  font-family: inherit;
  outline: none;
  transition: 0.2s;
}
.modal-form input:focus,
.modal-form select:focus,
.modal-form textarea:focus {
  border-color: #e84393;
}
.form-row {
  display: flex;
  gap: 16px;
  margin-bottom: 4px;
}
.form-row .half {
  flex: 1;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}
.btn-cancel,
.btn-save {
  padding: 8px 20px;
  border-radius: 30px;
  border: none;
  cursor: pointer;
}
.btn-cancel {
  background: #f0e0e6;
  color: #4e3f44;
}
.btn-save {
  background: #e84393;
  color: white;
}
.btn-save:hover {
  background: #c2185b;
}
.subpage-nav {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin: 40px 0 20px;
}
.tab-btn {
  padding: 10px 28px;
  border-radius: 40px;
  background: #ffeef3;
  color: #e84393;
  border: none;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}
.tab-btn:hover {
  background: #e84393;
  color: white;
}
.tab-btn.active {
  background: #e84393;
  color: white;
  box-shadow: 0 4px 12px rgba(232, 67, 147, 0.3);
}
.subpage-content {
  margin-top: 20px;
  min-height: 300px;
}
.loading-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f9f3f9;
}
.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #ffeef3;
  border-top: 4px solid #e84393;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@media (max-width: 980px) {
  .about-grid { flex-direction: column; }
  .info-card { flex: auto; max-width: 360px; margin: 0 auto; }
  .intro-card { padding: 28px 24px; }
}
@media (max-width: 620px) {
  .nav-links { justify-content: center; margin-top: 12px; gap: 18px; }
  .section-title { font-size: 32px; }
  .photo-item img { width: 130px; height: 130px; }
  .modal-container { padding: 20px; width: 95%; }
}
</style>