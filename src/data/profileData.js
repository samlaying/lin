export const profileData = {
  hero: {
    name: "林承列",
    title: "AI 产品经理｜商业化增长｜Agent Builder",
    slogan: "用 AI 创造价值，让产品驱动增长",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LinChenglie&backgroundColor=b6e3f4",
  },
  metrics: [
    {
      value: "+670万",
      label: "GMV 增长",
      icon: "💰",
      gradient: "from-ios-green to-ios-teal"
    },
    {
      value: "+1.3pp",
      label: "整体付费率提升",
      icon: "📈",
      gradient: "from-ios-blue to-ios-indigo"
    },
    {
      value: "92%",
      label: "失真投诉率下降",
      icon: "🎯",
      gradient: "from-ios-purple to-ios-pink"
    }
  ],
  coreCompetencies: [
    {
      title: "AI 产品落地",
      description: "从 0 到 1 推动 AI 产品落地，实现商业化价值",
      icon: "🚀",
      color: "ios-blue"
    },
    {
      title: "数据能力",
      description: "A/B 实验设计、数据分析、用户分层运营",
      icon: "📊",
      color: "ios-green"
    },
    {
      title: "产品能力",
      description: "需求分析、产品规划、项目管理、跨部门协作",
      icon: "💡",
      color: "ios-orange"
    },
    {
      title: "Workflow 自动化",
      description: "使用 n8n、Dify、Coze 构建自动化工作流",
      icon: "⚙️",
      color: "ios-indigo"
    },
    {
      title: "RAG",
      description: "检索增强生成，构建企业知识库和智能问答",
      icon: "📚",
      color: "ios-purple"
    },
    {
      title: "Prompt Engineering",
      description: "提示词工程，优化 AI 输出质量和稳定性",
      icon: "✨",
      color: "ios-pink"
    },
    {
      title: "Bad Case 分析",
      description: "系统化分析 AI 失败案例，持续优化模型效果",
      icon: "🔍",
      color: "ios-teal"
    }
  ],
  experiences: [
    {
      company: "字节跳动",
      department: "剪映事业部",
      position: "商业化产品实习生",
      duration: "2024.06 - 2024.09",
      highlights: [
        "AI 深度剪辑商业化提升",
        "A/B 实验设计与用户分层运营",
        "GMV 增长 670 万",
        "整体付费率提升 1.3pp"
      ],
      tags: ["A/B Testing", "用户运营", "商业化", "数据分析"],
      color: "ios-blue"
    },
    {
      company: "一起教育",
      position: "AI 产品经理实习生",
      duration: "2023.06 - 2023.09",
      highlights: [
        "学情报告 Agent 优化",
        "AI 视觉批改提效",
        "核心数据看板建设",
        "失真投诉率从 7.2% 降至 1.8%"
      ],
      tags: ["Agent", "AI 批改", "数据看板", "质量优化"],
      color: "ios-green"
    }
  ],
  projects: [
    {
      title: "多平台内容自动聚合与 AI 知识沉淀系统",
      description: "构建个人知识库，实现内容自动化处理与智能沉淀",
      details: [
        "B 站收藏夹 + 微信公众号内容聚合",
        "使用 n8n 自动抓取内容",
        "ASR 自动转录音频内容",
        "结构化抽取关键信息",
        "飞书多维表格沉淀管理",
        "沉淀 500+ AI 结构化词条"
      ],
      tech: ["n8n", "ASR", "飞书多维表格", "自动化工作流"],
      gradient: "from-ios-blue to-ios-purple",
      featured: true
    }
  ],
  skills: {
    ai: ["Claude", "ChatGPT", "Dify", "Coze", "Prompt Engineering"],
    development: ["Python", "SQL", "n8n", "Workflow"],
    design: ["Figma", "原型设计", "UI/UX"],
    data: ["DataEase", "数据分析", "A/B Testing"],
    tools: ["飞书", "Notion", "Linear", "Cursor"]
  },
  education: {
    school: "天津师范大学",
    major: "经济学",
    degree: "本科",
    courses: ["管理学", "市场营销", "概率论与数理统计", "计量经济学"],
    ranking: "专业前 10%"
  },
  contact: {
    email: "linchenglie@email.com",
    wechat: "your_wechat_id",
    location: "中国"
  }
}