<template>
  <div class="skills-section">
    <div class="skills-list">
      <div v-for="(skill, index) in skills" :key="index" class="skill-item">
        <div class="skill-info">
          <span class="skill-name">{{ skill.name }}</span>
          <span class="skill-level" @click="openLevelSelector(index)">
            {{ skill.levelText }}
            <i class="fas fa-pencil-alt" style="font-size: 12px; margin-left: 6px; opacity: 0.7;"></i>
          </span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${skill.level}%` }"></div>
        </div>
      </div>
    </div>

    <div v-if="showSelector" class="level-selector-overlay" @click="closeSelector">
      <div class="level-selector" @click.stop>
        <h4>选择熟练度</h4>
        <div
          v-for="option in levelOptions"
          :key="option.text"
          class="level-option"
          @click="selectLevel(option)"
        >
          {{ option.text }}
          <span class="level-value">{{ option.level }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  skillsData: { type: Array, default: () => [] }
})
const emit = defineEmits(['update-skill-level'])

const levelOptions = [
  { text: '精通', level: 85 },
  { text: '熟练', level: 70 },
  { text: '良好', level: 60 },
  { text: '及格', level: 50 }
]

const getLevelText = (level) => {
  if (level >= 85) return '精通'
  if (level >= 70) return '熟练'
  if (level >= 60) return '良好'
  return '及格'
}

// ✅ 修复：key 必须用 index，不能用 name，否则保存不刷新
const skills = computed(() => {
  return props.skillsData.map((skill, index) => ({
    ...skill,
    levelText: getLevelText(skill.level)
  }))
})

const showSelector = ref(false)
const currentIndex = ref(-1)

const openLevelSelector = (idx) => {
  currentIndex.value = idx
  showSelector.value = true
}

const closeSelector = () => {
  showSelector.value = false
  currentIndex.value = -1
}

const selectLevel = (option) => {
  if (currentIndex.value >= 0) {
    emit('update-skill-level', currentIndex.value, option.level)
  }
  closeSelector()
}
</script>

<style scoped>
.skills-section {
  margin: 60px 0 30px;
}
.skills-list {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
}
.skill-item {
  margin-bottom: 28px;
}
.skill-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.skill-name {
  font-weight: 600;
  color: #4e3f44;
  font-size: 18px;
}
.skill-level {
  color: #e84393;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.skill-level:hover {
  opacity: 0.8;
  text-decoration: underline;
}
.progress-bar {
  height: 14px;
  background: #f0e0e6;
  border-radius: 10px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #e84393, #f7a1c4);
  border-radius: 10px;
  transition: width 0.4s ease;
}
.level-selector-overlay {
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
.level-selector {
  background: white;
  border-radius: 28px;
  padding: 24px;
  width: 260px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}
.level-selector h4 {
  margin-bottom: 16px;
  color: #e84393;
}
.level-option {
  padding: 10px 16px;
  margin: 8px 0;
  border-radius: 40px;
  background: #ffeef3;
  cursor: pointer;
  transition: 0.2s;
  display: flex;
  justify-content: space-between;
}
.level-option:hover {
  background: #e84393;
  color: white;
}
.level-value {
  font-size: 14px;
  opacity: 0.8;
}
</style>