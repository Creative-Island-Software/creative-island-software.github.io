import type { Dictionary } from "./types"

// Chino simplificado. Las apps no están en chino: cada tarjeta lo avisa.
export const zh: Dictionary = {
  meta: {
    title: "Creative Island Software · 简单易用、无需账户的应用",
    description:
      "Creative Island Software：简单、美观、无需账户的移动应用。Kaizen、Toki、Danjiki、Kakeibo、Aguita 和 MotivZen，由智利开发者 Bastián Berríos 开发。",
  },
  nav: { label: "主导航", about: "关于", projects: "应用", contact: "联系", collabs: "项目" },
  hero: {
    eyebrow: "独立开发 · 智利",
    titleLine1: "简单的应用，",
    titleLine2: "精美且无需账户。",
    ctaProjects: "查看我的应用",
    ctaContact: "联系我",
    iconsLabel: "我的应用",
  },
  about: {
    title: "关于我",
    paragraphs: [
      "我是 Bastián Berríos，来自智利的计算机工程师（Ingeniero Civil Informático），在软件和游戏开发领域拥有 5 年以上经验。Creative Island Software 是我的独立工作室：一座小岛，我在这里制作简单、美观并尊重你隐私的应用。",
      "我参与过产品开发的完整周期：需求分析、设计、编程、测试和维护。我的应用使用 React、TypeScript 和 Tauri 开发，无需账户，数据只保存在你的设备上。",
      "Creative Island Software 这个名字诞生于我大学一年级，当时为一门课程虚构了一家公司。我一直相信，一个项目要成为现实，就需要有名有姓。我的目标是在不久的将来把它变成一家真正的公司。",
    ],
    values: [
      { title: "无需账户", text: "打开应用即可使用，无需注册和密码。" },
      { title: "数据保存在设备上", text: "所有内容都保存在本地，没有自有服务器。" },
      { title: "用心制作", text: "精心设计、清晰简洁、没有干扰的界面。" },
    ],
  },
  projects: {
    title: "应用",
    intro: "使用 React、TypeScript 和 Tauri 开发的应用，Android 端包含原生层。",
    published: "已发布",
    development: "开发中",
    play: "在 Google Play 查看",
    allOnPlay: "在 Google Play 查看我的全部应用",
    zoom: "放大：{alt}",
    close: "关闭",
    chipsLabel: "平台与技术",
    shotAlt: "{app}：截图 {n}",
  },
  collabs: {
    title: "项目",
    intro: "我作为程序员参与过的游戏、互动体验和软件项目。",
    visit: "查看项目",
    credit: "游戏官方图片，版权归其权利人所有。",
    creditCapture: "图片截取自项目视频。",
    independent: "独立项目",
    items: {
      "empresa-agricola": {
        role: "创作者兼开发者",
        description:
          "一款用于管理农业公司员工档案的桌面程序。它把分散在数千份 Word 合同中的数据整理为每人一份档案，支持按姓名或 RUT（智利身份号码）搜索、CSV 导入与导出和自动备份。无需联网即可使用。",
        credit: "应用界面为西班牙语。截图中的人物均为虚构。",
      },
      "under-roots": {
        role: "开发者（Godot）",
        description:
          "一款带有动作和潜行元素的 3D 收集类平台游戏，复古风格搭配现代操作。我开发了平台与物理逻辑、带状态管理的检查点系统，以及交互和玩家操控机制。",
      },
      "tormented-souls": {
        role: "游戏程序员",
        description: "一款固定视角的生存恐怖冒险游戏，灵感来自该类型的经典作品，已在 Steam 发售。我参与了它的编程工作。",
      },
      "revenant-souls": {
        role: "主程序员兼游戏设计",
        description:
          "一款 2D 开放世界生存探索游戏，带有永久死亡和以献祭换取复活的机制。我主导了开发：撰写游戏设计文档（GDD）、主持团队会议、协助制定计划并设计新机制。",
      },
      "museo-corbeta-esmeralda": {
        role: "团队负责人兼程序员（Unity）",
        description:
          "为 Corbeta Esmeralda 博物馆制作的互动体验，包含关于智利海洋与港口的动画、地图和互动活动。我带领一个小团队，并与客户会面确定项目范围。",
      },
      "toro-de-piedra": {
        role: "团队负责人兼程序员（Unity）",
        description:
          "为 Toro de Piedra 葡萄酒制作的 Kinect 互动活动：观众在屏幕前踩葡萄参与。我带领一个小团队，并与客户会面确定项目范围。",
      },
      "dr-panda-school": {
        role: "程序员（移植）",
        description: "Dr. Panda 儿童游戏的网页版。我参与了将游戏从 Unity（C#）移植到 Cocos Creator（TypeScript）的工作。",
      },
    },
  },
  contact: {
    title: "联系方式",
    introGithub: "在 GitHub 查看我的更多作品。",
    introEmail: "对应用有疑问、想法或建议？欢迎给我写信。",
    github: "GitHub · bbastiann",
  },
  footer: { country: "智利", privacy: "隐私政策" },
  apps: {
    motivzen: {
      tagline: "每天一句斯多葛名言",
      description:
        "每天一句简短有力、受斯多葛哲学启发的话语，在应用和主屏幕小组件中呈现。包含马可·奥勒留、塞内卡、爱比克泰德等人的语录、原创格言和可选的每日提醒。",
      note: "应用暂不支持中文，隐私政策为英文版。",
    },
    aguita: {
      tagline: "提醒你喝水的小助手",
      description:
        "轻点一下即可记录每杯水，查看距离每日目标的进度，并提供历史记录、连续达标天数和每日补水小知识。还有按你的时间安排发送的温和提醒和主屏幕小组件。",
      note: "应用暂不支持中文，隐私政策为英文版。",
    },
    kaizen: {
      tagline: "每天进步一点点",
      description:
        "简约温馨的习惯追踪应用。完成每日清单，积累连续记录，按周、月、年查看进度。支持戒除习惯、彩色分类和主屏幕小组件。",
      note: "应用暂不支持中文，隐私政策为英文版。",
    },
    toki: {
      tagline: "适合学习的宁静番茄钟",
      description:
        "氛围舒适的专注计时器。支持番茄钟、倒计时和秒表，提供数字、环形和指针时钟、浅色与深色主题，以及专注记录统计。",
      note: "应用暂不支持中文，隐私政策为英文版。",
    },
    danjiki: {
      tagline: "你的间歇性断食记录",
      description:
        "使用计时器和 16-8、18-6 等方案记录断食。了解断食期间身体经历的 11 个阶段，记录体重并查看变化。提供小组件和阶段提醒。",
      note: "应用暂不支持中文，隐私政策为英文版。",
    },
    "bolsillo-claro": {
      tagline: "支出和信用卡一目了然",
      description:
        "管理信用卡额度和日常小额开销：剩余额度、账单日与还款日、月度目标、周期性支出、分期付款以及文件备份。支持 8 种语言。",
      note: "应用暂不支持中文，隐私政策为西班牙语。",
    },
  },
}
