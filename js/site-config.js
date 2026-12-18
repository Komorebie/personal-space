(function (global) {
  /**
   * 个人网站全局配置与模块注册表
   * 后续新增模块（如项目作品、学习笔记、工具箱等）只需在此处注册，并在 js/modules/ 下添加渲染器即可。
   */
  global.SITE_CONFIG = {
    brandName: "Personal Studio",
    brandCn: "个人空间",
    owner: "东华大学 · 期末备考与个人主页",
    semester: "2026 秋季学期",
    defaultModule: "exam",
    cloudSync: {
      enabled: true,
      supabaseUrl: "https://qhnvaatettrsokfeqxha.supabase.co",
      publishableKey: "sb_publishable_BKhAwCuqNF0ZoSSvolrAmQ_J6fQdDQE",
      syncFunction: "sync-progress"
    },
    modules: [
      {
        id: "exam",
        name: "期末复习",
        shortName: "期末复习",
        icon: "book",
        status: "active",
        access: "owner",
        badge: "三科全套",
        description: "涵盖机器学习（200题+10章总结+10套模拟卷）、深度学习与AI（167题+12简答+52名词解释）与工程数学（历年真题卷+考纲押题+计算题视频教程+36客观题）。"
      },
      {
        id: "home",
        name: "个人主页",
        shortName: "主页概览",
        icon: "grid",
        status: "active",
        access: "public",
        badge: "总览",
        description: "个人网站统一入口与模块总览，集中展示当前学习进度与后续规划模块。"
      },
      {
        id: "notes",
        name: "学习笔记",
        shortName: "学习笔记",
        icon: "file",
        status: "planned",
        access: "public",
        badge: "规划中",
        description: "课程公式速查表、核心概念辨析、计算大题手算例题与 Markdown 知识库。"
      },
      {
        id: "projects",
        name: "项目作品",
        shortName: "项目作品",
        icon: "layers",
        status: "planned",
        access: "public",
        badge: "规划中",
        description: "个人课程设计、算法实验可视化 Demo 与工程项目展示墙。"
      },
      {
        id: "about",
        name: "关于我",
        shortName: "关于我",
        icon: "user",
        status: "planned",
        access: "public",
        badge: "规划中",
        description: "个人简介、技术栈、学习路线与联系方式。"
      }
    ]
  };
})(window);
