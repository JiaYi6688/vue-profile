import { defineStore } from 'pinia'
import request from '@/utils/request'

export const useResumeStore = defineStore('resume', {
  state: () => ({
    personalInfo: {
      name: '贾怡',
      title: '移动应用开发 · 创想家',
      phone: '19732912909',
      email: '2636175212@qq.com',
      school: '河北资源环境职业技术学院',
      location: '石家庄 · 家乡味道',
      bio: '热爱编程，善于创新，技术驱动未来。',
      introTitle: '小怡介绍',
      introduction: 'Hello，我是贾怡，一个用代码编织创意、用笑容点亮日常的计算机女孩～\n\n作为一名计算机专业的学生，我享受在0和1的世界里“打怪升级”，无论是设计精巧的算法逻辑，还是用前端框架搭建出绚丽的交互界面，都让我充满成就感！\n我相信，技术的理性与审美的感性可以完美融合——就像写出优雅的代码，也能打造出兼具功能性与美感的产品。\n\n在校期间，我斩获全国工业设计职业技能大赛国家级一等奖、省级一等奖，同时获得国家励志奖学金、校级演讲比赛二等奖，并熟练掌握Java、Android、Vue、SpringBoot等核心技术。\n\n期待和大家一起学习成长，在代码与美学的世界里发现更多惊喜！',
      signature: '—— 贾怡 ✨'
    },
    skills: [
      { name: 'Vue.js', level: 85 },
      { name: 'JavaScript (ES6+)', level: 80 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'Java / Spring Boot', level: 75 },
      { name: 'Android 开发', level: 70 },
      { name: 'React (基础)', level: 65 }
    ],
    experiences: [
      {
        id: '1',
        time: '2024 - 2027',
        title: '移动应用开发专业',
        organization: '河北资源环境职业技术学院',
        detail: '专科阶段系统学习移动应用开发、前端框架、数据库、Java程序设计等课程。综合绩点排名专业前10%，多次获得校级一等奖学金。',
        achievements: [],
        showDetail: false
      },
      {
        id: '2',
        time: '2024 - 至今',
        title: '校园活动与实践',
        organization: '河北资源环境职业技术学院',
        detail: '',
        achievements: [
          '在校期间担任班干部，锻炼组织协调能力；',
          '大一大二期间以入团积极分子身份严格要求自己，顺利通过考察，正式成为一名共青团员；',
          '加入学校软件开发社团，参与技术分享、项目实践，提升编程与团队协作能力；',
          '积极参与校内各类文体活动，多次报名参加系级、院级演讲比赛。'
        ],
        showDetail: false
      },
      {
        id: '3',
        time: '2024 - 2026',
        title: '获奖情况',
        organization: '校级 / 省级 / 国家级荣誉',
        detail: '',
        achievements: [
          '2024~2026年 3次校级“一等奖学金”',
          '2025年 校级“三好学生”',
          '2025年 国家励志奖学金',
          '2025年 第五届全国工业设计职业技能大赛（人工智能训练师赛项）国家级一等奖',
          '2025年 河北省轻工业设计行业职业技能大赛（人工智能赛项）省级一等奖',
          '2025年 系部“优秀志愿者”',
          '2025年 校级演讲比赛“二等奖”'
        ],
        showDetail: false
      }
    ],
    honorList: [
      { title: '省赛一等奖', caption: '🏅 省职业院校技能大赛一等奖', img: '/src/assets/ry1.jpg', id: '1' },
      { title: '国赛金奖', caption: '🏆 全国工业设计职业技能大赛 国奖', img: '/src/assets/ry2.jpg', id: '2' },
      { title: '国家励志奖学金', caption: '📖 国家励志奖学金', img: '/src/assets/ry3.jpg', id: '3' },
      { title: '三好学生', caption: '⭐ 校级三好学生标兵', img: '/src/assets/ry4.jpg', id: '4' },
      { title: '演讲比赛', caption: '🎙️ 演讲比赛二等奖', img: '/src/assets/ry5.jpg', id: '5' }
    ],
    honorSummary: '累计国家级奖项2项 · 省级3项 · 校级荣誉若干',
    profile: {
      name: '贾怡',
      title: '移动应用开发 · 创想家',
      gender: '女',
      age: 20,
      phone: '19732912909',
      email: '2636175212@qq.com',
      location: '石家庄 · 家乡味道',
      school: '河北资源环境职业技术学院',
      degree: '专科',
      major: '移动应用开发',
      graduationDate: '2027-06-01',
      avatar: ''
    },
    studyExperiences: [],
    workExperiences: [],
    projects: []
  }),

  actions: {
    async fetchAllData() {
      try {
        const [
          personalRes,
          skillsRes,
          experiencesRes,
          honorRes,
          honorSummaryRes,
          profileRes
        ] = await Promise.all([
          request.get('/personalInfo').catch(() => ({ data: {} })),
          request.get('/skills').catch(() => ({ data: { items: [] } })),
          request.get('/experiences').catch(() => ({ data: { items: [] } })),
          request.get('/honorList').catch(() => ({ data: { items: [] } })),
          request.get('/honorSummary').catch(() => ({ data: '' })),
          request.get('/profile').catch(() => ({ data: {} }))
        ])

        if (Object.keys(personalRes.data).length) this.personalInfo = personalRes.data

        // 从 items 中提取数组
        if (skillsRes.data && Array.isArray(skillsRes.data.items)) {
          this.skills = skillsRes.data.items
        }
        if (experiencesRes.data && Array.isArray(experiencesRes.data.items)) {
          // 为前端添加辅助字段
          this.experiences = experiencesRes.data.items.map(exp => ({
            ...exp,
            showDetail: false,
            achievementsText: exp.achievements ? exp.achievements.join('\n') : ''
          }))
        } else {
          // 确保有辅助字段
          this.experiences = this.experiences.map(exp => ({
            ...exp,
            achievementsText: exp.achievements ? exp.achievements.join('\n') : ''
          }))
        }
        if (honorRes.data && Array.isArray(honorRes.data.items)) {
          this.honorList = honorRes.data.items
        }
        if (typeof honorSummaryRes.data === 'string') {
          this.honorSummary = honorSummaryRes.data
        }
        if (Object.keys(profileRes.data).length) this.profile = profileRes.data

      } catch (error) {
        console.error('数据加载失败，使用默认数据', error)
      }
    },

    async updatePersonalInfo(data) {
      this.personalInfo = data
      await request.put('/personalInfo', this.personalInfo)
    },

    async updateSkills(skills) {
      // 将数组包装为对象 { items: skills }
      await request.put('/skills', { items: skills })
      this.skills = skills
    },

    async updateExperiences(experiences) {
      // 移除前端专用字段 showDetail 和 achievementsText
      const cleaned = experiences.map(({ showDetail, achievementsText, ...rest }) => rest)
      await request.put('/experiences', { items: cleaned })
      this.experiences = experiences
    },

    async updateHonorList(honorList) {
      await request.put('/honorList', { items: honorList })
      this.honorList = honorList
    },

    async updateHonorSummary(summary) {
      await request.put('/honorSummary', summary)   // 字符串直接发送
      this.honorSummary = summary
    },

    async updateProfile(profile) {
      this.profile = profile
      await request.put('/profile', this.profile)
    }
  }
})