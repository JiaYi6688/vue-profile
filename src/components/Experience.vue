<template>
  <div class="experience-section">
    <div class="exp-list">
      <div v-for="(exp, idx) in experiencesData" :key="idx" class="exp-item">
        <div class="exp-header" @click="toggleDetail(idx)">
          <div class="exp-time"><i class="far fa-calendar-alt"></i> {{ exp.time }}</div>
          <div class="exp-title">{{ exp.title }} @ {{ exp.organization }}</div>
          <div class="exp-toggle">
            <i :class="exp.showDetail ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
          </div>
        </div>
        <div v-if="exp.showDetail" class="exp-detail">
          <p v-if="exp.detail">{{ exp.detail }}</p>
          <ul v-if="exp.achievements && exp.achievements.length">
            <li v-for="ach in exp.achievements" :key="ach">{{ ach }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  experiencesData: { type: Array, default: () => [] }
})
const emit = defineEmits(['toggle-detail'])

const toggleDetail = (idx) => {
  if (!props.experiencesData[idx]) return
  const newState = !props.experiencesData[idx].showDetail
  emit('toggle-detail', idx, newState)
}
</script>

<style scoped>
.experience-section {
  margin: 30px 0 50px;
}
.exp-list {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}
.exp-item {
  background: #fff;
  border-radius: 32px;
  margin-bottom: 28px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
  overflow: hidden;
}
.exp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 28px;
  cursor: pointer;
  transition: 0.2s;
  background: #fff;
  border-bottom: 1px solid #ffe0e8;
}
.exp-header:hover {
  background: #fffafb;
}
.exp-time {
  font-weight: 600;
  color: #e84393;
  min-width: 150px;
  font-size: 16px;
}
.exp-title {
  flex: 1;
  margin-left: 24px;
  font-weight: 600;
  color: #3b2c2f;
  font-size: 18px;
}
.exp-toggle {
  color: #e84393;
  font-size: 18px;
}
.exp-detail {
  padding: 24px 28px;
  background: #fefafb;
  border-top: 1px solid #ffe0e8;
  font-size: 16px;
  line-height: 1.7;
}
.exp-detail p {
  margin-bottom: 12px;
}
.exp-detail ul {
  margin-left: 20px;
}
.exp-detail li {
  margin: 8px 0;
}
</style>