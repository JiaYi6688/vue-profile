<template>
  <div class="manager-page">
    <nav>
      <div class="container nav-container">
        <div class="logo"><img :src="logoImg" alt="logo" /></div>
        <div class="des">个人<span>简历管理</span></div>
        <ul class="nav-links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/index">个人简历</router-link></li>
          <li><router-link to="/manager">简历管理</router-link></li>
          <li class="welcome-text">✨ 越努力，越幸运 ✨</li>
        </ul>
      </div>
    </nav>

    <div class="manager-wrapper" v-if="!loading">
      <div class="container">
        <div class="info-header">
          <h2 class="section-title">简历管理系统</h2>
        </div>

        <div class="manager-layout">
          <div class="sidebar">
            <div
              v-for="item in menuItems"
              :key="item.key"
              class="sidebar-item"
              :class="{ active: activeMenu === item.key }"
              @click="activeMenu = item.key"
            >
              <i :class="item.icon"></i>
              <span>{{ item.label }}</span>
            </div>
          </div>

          <div class="main-content">
            <!-- 个人中心 -->
            <div v-if="activeMenu === 'profile'" class="content-card">
              <div class="avatar-upload">
                <img :src="profile.avatar || defaultAvatar" alt="头像" class="profile-avatar" />
                <label class="upload-btn" for="avatar-input">更换头像</label>
                <input type="file" id="avatar-input" accept="image/*" @change="handleAvatarUpload" style="display: none" />
              </div>
              <div class="form-grid">
                <div class="form-group"><label>职位</label><input type="text" v-model="profile.title" /></div>
                <div class="form-group"><label>姓名</label><input type="text" v-model="profile.name" /></div>
                <div class="form-group"><label>性别</label><select v-model="profile.gender"><option>男</option><option>女</option><option>保密</option></select></div>
                <div class="form-group"><label>年龄</label><input type="number" v-model.number="profile.age" /></div>
                <div class="form-group"><label>手机号</label><input type="tel" v-model="profile.phone" /></div>
                <div class="form-group"><label>邮箱</label><input type="email" v-model="profile.email" /></div>
                <div class="form-group"><label>现居地</label><input type="text" v-model="profile.location" /></div>
                <div class="form-group"><label>毕业院校</label><input type="text" v-model="profile.school" /></div>
                <div class="form-group"><label>学历</label><input type="text" v-model="profile.degree" /></div>
                <div class="form-group"><label>专业</label><input type="text" v-model="profile.major" /></div>
                <div class="form-group"><label>毕业时间</label><input type="date" v-model="profile.graduationDate" /></div>
              </div>
              <div class="action-buttons"><button class="save-btn" @click="saveProfile">保存修改</button></div>
            </div>

            <!-- 个人介绍 -->
            <div v-if="activeMenu === 'intro'" class="content-card">
              <h3>个人介绍</h3>
              <div class="intro-editor">
                <label>标题</label><input type="text" v-model="personalInfo.introTitle" />
                <label>正文</label><textarea v-model="personalInfo.introduction" rows="12"></textarea>
                <label>署名</label><input type="text" v-model="personalInfo.signature" />
              </div>
              <div class="action-buttons"><button class="save-btn" @click="saveIntroduction">保存修改</button></div>
            </div>

            <!-- 教育经历 -->
            <div v-if="activeMenu === 'experience'" class="content-card">
              <div class="list-header">
                <h3>教育 & 经历</h3>
                <button class="add-btn" @click="addExperienceItem">添加经历</button>
              </div>
              <div class="list-items">
                <div v-for="(exp, idx) in experiences" :key="exp.id || idx" class="list-item">
                  <div class="item-header">
                    <input type="text" v-model="exp.time" placeholder="时间" />
                    <button class="delete-btn" @click="removeExperienceItem(idx)">删除</button>
                  </div>
                  <input type="text" v-model="exp.title" placeholder="标题" />
                  <input type="text" v-model="exp.organization" placeholder="学校/单位" />
                  <textarea rows="2" v-model="exp.detail" placeholder="详细描述"></textarea>
                  <div class="achievements-group">
                    <label>成就/奖项（每项一行）</label>
                    <textarea rows="3" v-model="exp.achievementsText"></textarea>
                  </div>
                </div>
              </div>
              <div class="action-buttons"><button class="save-btn" @click="saveExperiences">保存全部</button></div>
            </div>

            <!-- 专业技能（已恢复等级选择下拉框） -->
            <div v-if="activeMenu === 'skills'" class="content-card">
              <div class="list-header">
                <h3>专业技能</h3>
                <button class="add-btn" @click="addSkillItem">添加技能</button>
              </div>
              <div class="skills-list">
                <div v-for="(skill, idx) in skills" :key="skill.id || idx" class="skill-item-form">
                  <input type="text" v-model="skill.name" placeholder="技能名称" />
                  <!-- 恢复等级选择 -->
                  <select v-model="skill.level">
                    <option :value="85">精通</option>
                    <option :value="70">熟练</option>
                    <option :value="60">良好</option>
                  </select>
                  <button class="delete-btn" @click="removeSkillItem(idx)">删除</button>
                </div>
              </div>
              <div class="action-buttons"><button class="save-btn" @click="saveSkills">保存全部</button></div>
            </div>

            <!-- 个人荣誉 -->
            <div v-if="activeMenu === 'honor'" class="content-card">
              <div class="list-header">
                <h3>个人荣誉</h3>
                <button class="add-btn" @click="addHonorItem">添加荣誉</button>
              </div>
              <div class="list-items">
                <div v-for="(item, idx) in honorList" :key="item.id || idx" class="list-item">
                  <div class="item-header">
                    <input type="text" v-model="item.title" placeholder="荣誉标题" />
                    <button class="delete-btn" @click="removeHonorItem(idx)">删除</button>
                  </div>
                  <div class="honor-img-upload">
                    <img :src="item.img || defaultHonorImg" alt="荣誉图片" class="honor-img-preview" />
                    <label class="upload-btn" :for="'honor-img-' + idx">更换图片</label>
                    <input type="file" :id="'honor-img-' + idx" accept="image/*" @change="(e) => handleHonorImageUpload(e, idx)" style="display: none" />
                  </div>
                  <textarea rows="2" v-model="item.caption" placeholder="荣誉描述"></textarea>
                </div>
              </div>
              <div class="honor-summary-editor">
                <label>荣誉总结</label>
                <input type="text" v-model="honorSummaryInput" />
              </div>
              <div class="action-buttons">
                <button class="save-btn" @click="saveHonorList">保存荣誉</button>
                <button class="save-btn" @click="saveHonorSummary">保存总结</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useResumeStore } from '@/stores/resume'
import logoImg from '@/assets/logo.jpg'
import defaultAvatar from '@/assets/证件照片.jpg'
import defaultHonorImg from '@/assets/ry1.jpg'

const store = useResumeStore()
const loading = ref(true)
const activeMenu = ref('profile')
const menuItems = [
  { key: 'profile', label: '个人中心', icon: 'fas fa-user-circle' },
  { key: 'intro', label: '个人介绍', icon: 'fas fa-user-edit' },
  { key: 'experience', label: '教育 & 经历', icon: 'fas fa-book-open' },
  { key: 'skills', label: '专业技能', icon: 'fas fa-code' },
  { key: 'honor', label: '个人荣誉', icon: 'fas fa-medal' }
]

const personalInfo = store.personalInfo
const profile = store.profile
const experiences = store.experiences
const skills = store.skills
const honorList = store.honorList
const honorSummaryInput = ref(store.honorSummary || '')

// 图片压缩函数
const compressImage = (file, maxSizeKB = 90) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (e) => {
      const img = new Image()
      img.src = e.target.result
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height
        const maxWidth = 800
        const maxHeight = 800
        if (width > height) {
          if (width > maxWidth) {
            height = height * (maxWidth / width)
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width = width * (maxHeight / height)
            height = maxHeight
          }
        }
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        let quality = 0.7
        let result = canvas.toDataURL('image/jpeg', quality)
        while (result.length > maxSizeKB * 1024 && quality > 0.1) {
          quality -= 0.1
          result = canvas.toDataURL('image/jpeg', quality)
        }
        resolve(result)
      }
      img.onerror = reject
    }
    reader.onerror = reject
  })
}

// 保存个人中心
const saveProfile = async () => {
  try {
    await store.updatePersonalInfo(store.personalInfo)
    await store.updateProfile(profile)
    alert('保存成功')
  } catch (e) {
    alert('保存失败')
    console.error(e)
  }
}

// 头像上传
const handleAvatarUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    alert('请选择图片文件')
    return
  }
  try {
    const compressedBase64 = await compressImage(file, 90)
    profile.avatar = compressedBase64
    alert('头像已更新，请点击“保存修改”')
  } catch (err) {
    console.error('头像压缩失败', err)
    alert('头像处理失败，请选择较小的图片')
  }
}

// 荣誉图片上传
const handleHonorImageUpload = async (e, idx) => {
  const file = e.target.files[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    alert('请选择图片文件')
    return
  }
  try {
    const compressedBase64 = await compressImage(file, 90)
    honorList[idx].img = compressedBase64
    alert('荣誉图片已更新，请点击“保存荣誉”')
  } catch (err) {
    console.error('荣誉图片压缩失败', err)
    alert('图片处理失败，请选择较小的图片')
  }
}

// 保存介绍
const saveIntroduction = async () => {
  try {
    await store.updatePersonalInfo(personalInfo)
    alert('保存成功')
  } catch (e) { alert('失败'); console.error(e) }
}

// 教育经历
const addExperienceItem = () => {
  experiences.push({
    id: Date.now().toString(), time: '', title: '', organization: '', detail: '', achievements: [], achievementsText: ''
  })
}
const removeExperienceItem = (idx) => experiences.splice(idx, 1)
const saveExperiences = async () => {
  try {
    experiences.forEach(exp => {
      if (exp.achievementsText) exp.achievements = exp.achievementsText.split('\n').filter(Boolean)
    })
    await store.updateExperiences(experiences)
    alert('保存成功')
  } catch (e) { alert('失败'); console.error(e) }
}

// 专业技能（恢复等级选择）
const addSkillItem = () => {
  skills.push({ name: '', level: 70, id: Date.now().toString() })
}
const removeSkillItem = (idx) => {
  skills.splice(idx, 1)
}
const saveSkills = async () => {
  try {
    await store.updateSkills(skills)
    alert('保存成功')
  } catch (e) {
    alert('保存失败')
    console.error(e)
  }
}

// 个人荣誉
const addHonorItem = () => honorList.push({ id: Date.now().toString(), title: '', caption: '', img: '' })
const removeHonorItem = (idx) => honorList.splice(idx, 1)
const saveHonorList = async () => {
  try {
    await store.updateHonorList(honorList)
    alert('保存成功')
  } catch (e) { alert('失败'); console.error(e) }
}
const saveHonorSummary = async () => {
  try {
    await store.updateHonorSummary(honorSummaryInput.value)
    alert('保存成功')
  } catch (e) { alert('失败'); console.error(e) }
}

onMounted(async () => {
  await store.fetchAllData()
  loading.value = false
})
</script>

<style scoped>
.manager-page { background: #f9f3f9; min-height: 100vh; }
.container { width: 1200px; max-width: 92%; margin: 0 auto; }
nav { background: #fff; padding: 12px 0; box-shadow: 0 4px 18px rgba(0,0,0,0.05); }
.nav-container { display: flex; align-items: center; justify-content: space-between; }
.logo img { height: 48px; border-radius: 12px; }
.des { font-size: 20px; font-weight: bold; color: #e84393; }
.nav-links { display: flex; list-style: none; gap: 28px; }
.nav-links a { text-decoration: none; color: #333; }
.manager-wrapper { padding: 40px 0; }
.section-title { text-align: center; font-size: 32px; color: #222; }
.manager-layout { display: flex; gap: 30px; margin-top: 20px; }
.sidebar { flex: 0 0 240px; background: white; border-radius: 20px; padding: 20px; }
.sidebar-item { padding: 12px 16px; cursor: pointer; border-radius: 12px; margin: 4px 0; }
.sidebar-item.active { background: #e84393; color: white; }
.main-content { flex: 1; }
.content-card { background: white; border-radius: 20px; padding: 30px; margin-bottom: 20px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { margin-bottom: 12px; }
.form-group label { display: block; margin-bottom: 6px; font-size: 14px; color: #555; }
input, textarea, select { width: 100%; padding: 10px 14px; border: 1px solid #ddd; border-radius: 12px; }
.action-buttons { margin-top: 20px; text-align: right; }
.save-btn { background: #e84393; color: white; border: none; padding: 10px 24px; border-radius: 12px; cursor: pointer; }
.list-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.add-btn { background: #fcc; border: none; padding: 8px 16px; border-radius: 12px; cursor: pointer; }
.list-item { background: #fef; padding: 16px; border-radius: 12px; margin-bottom: 12px; }
.skill-item-form { display: flex; gap: 12px; align-items: center; margin-bottom: 10px; }
.delete-btn { background: none; border: none; color: #e84393; cursor: pointer; }
.avatar-upload { text-align: center; margin-bottom: 20px; }
.profile-avatar { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; }
.upload-btn { display: inline-block; padding: 6px 14px; background: #fcc; border-radius: 12px; cursor: pointer; }
.honor-summary-editor { margin-top: 20px; }
.honor-img-upload { text-align: center; margin-bottom: 12px; }
.honor-img-preview { width: 100px; height: 100px; object-fit: cover; border-radius: 8px; margin-bottom: 8px; border: 1px solid #ddd; }
</style>