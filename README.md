# 今日三件

<div align="center">

**在容量内，做对的事**

极简待办清单应用 - 每天只做三件最重要的事

[在线体验](https://jinri3.com) · [报告问题](https://github.com/caisuqing666/jinri-todo-3/issues) · [功能建议](https://github.com/caisuqing666/jinri-todo-3/issues)

</div>

---

## ✨ 产品哲学

「今日三件」不是一个"更强大的待办清单"，而是一个**过滤器**。

我们相信：
- 你不需要把所有事情放进来
- 你今天不需要"规划好一切"
- 今天，只会发生三次承诺

### 核心价值

**硬限制 > 软提醒**  
每天最多 3 件事，严格限制。这不是功能缺陷，而是设计核心。

**保护容量 > 提升效率**  
目标用户是"已经很自律，但正在被自律消耗的人"。产品保护三个层次的容量：
- 决策能量（每次"接下来做什么"的判断都消耗能量）
- 注意力容量（同时能放在心里的事情数量）
- 情绪承载力（对未完成事项的心理耐受度）

**回收选择权**  
不做智能排序、AI推荐。让你自己判断什么最重要。

---

## 🎯 核心功能

### 1. 今日三件（硬限制）
- 每天最多添加 3 件事，严格限制
- 第 4 件事会被温和拒绝，自动进入 Tomorrow Pool
- 完成任务后可查看"今日回顾"

### 2. Tomorrow Pool（焦虑缓冲区）
- 不是第二个 todo 列表，是**情绪缓冲区**
- 让判断被安全延迟，而不是被焦虑绑架
- 不高亮、不提醒"你有 X 件未处理"
- 允许任务自然衰减重要性

### 3. 每日复盘（正向反馈）
- 让"已经完成的部分"被真实地承认
- 只有完成/未完成两种状态，无评分、无效率指标
- 未完成不标红、不要求解释
- 可选的"一句话记录"（心理封口，非总结分析）

---

## 🚀 技术栈

- **框架**: Next.js 14.2 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS + 8px 网格系统
- **状态管理**: React Context + useReducer
- **持久化**: localStorage
- **字体**: Crimson Pro (衬线) + DM Mono (等宽)
- **PWA**: 完整支持离线使用

---

## 📱 响应式设计

### 三级断点系统
```
小屏手机 (<375px)   - iPhone SE, 旧设备
标准手机 (376-768px) - iPhone 12/13/14, 主流 Android
平板及以上 (>768px)  - iPad, 桌面
```

### 移动端优化亮点
- ✅ 触摸目标 ≥44px（WCAG AAA 标准）
- ✅ 输入框移动端垂直堆叠
- ✅ 支持刘海屏安全区域
- ✅ 键盘优化（`enterKeyHint="done"`）
- ✅ 点击反馈动画（`:active` 状态）
- ✅ 字号响应式（14px → 15px → 16px）

详见：[移动端优化文档](MOBILE-OPTIMIZATION.md)

---

## 🎨 设计系统

### 视觉理念
**印刷美学 + 纸质感**

- **主色**: 深墨色 (#1A1A1A)
- **强调色**: 橙红色（完成状态、链接）
- **背景**: 纸质白 (#FDFDFB)
- **字体**: Crimson Pro（正文）+ DM Mono（数字）

### 间距系统（8px 网格）
```css
xs: 8px   sm: 16px   md: 24px
lg: 32px  xl: 48px   2xl: 80px
```

### 阴影系统
- **卡片**: 纸质投影（柔和多层阴影）
- **悬停**: 增强投影（提升 z 轴感知）

---

## 📦 项目结构

```
my-project/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── page.tsx         # 首页（今日三件）
│   │   ├── pool/            # Tomorrow Pool 页面
│   │   ├── review/          # 今日回顾页面
│   │   ├── layout.tsx       # 根布局 + SEO 配置
│   │   └── globals.css      # 全局样式 + 响应式
│   ├── components/          # React 组件
│   │   ├── TodayView.tsx    # 今日三件主视图
│   │   ├── AddTaskInput.tsx # 任务输入框
│   │   ├── TaskItem.tsx     # 任务卡片
│   │   ├── RejectionModal.tsx # 拒绝弹窗
│   │   └── ...
│   ├── contexts/            # React Context
│   │   └── AppContext.tsx   # 全局状态管理
│   ├── types/               # TypeScript 类型
│   └── utils/               # 工具函数
├── public/                  # 静态资源
│   ├── icon-192.png        # PWA 图标
│   ├── icon-512.png        # PWA 图标
│   ├── favicon.png         # 浏览器图标
│   ├── manifest.json       # PWA 配置
│   └── robots.txt          # SEO 配置
├── test-screenshots/       # 测试截图（19张）
├── TEST-REPORT.md          # 完整测试报告
├── MOBILE-OPTIMIZATION.md  # 移动端优化文档
└── PWA-VERIFICATION.md     # PWA 验证报告
```

---

## 🛠️ 本地开发

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本
```bash
npm run build
npm start
```

### 代码检查
```bash
npm run lint
```

---

## 🧪 测试

已完成全面的响应式测试：

- ✅ 5 个页面 × 3 个尺寸 = 15 个场景
- ✅ 所有核心交互流程
- ✅ PWA 图标加载
- ✅ 触摸目标可用性
- ✅ 键盘体验

详见：[测试报告](TEST-REPORT.md)

**测试截图**: 19 张，覆盖桌面版、iPhone SE、iPhone 12 三个尺寸

---

## 📊 SEO 优化

### 内部链接策略
- 所有内页都通过面包屑导航链接首页
- 71% 的链接指向首页（集中权重）
- Schema.org BreadcrumbList 结构化数据

### Meta 标签
- ✅ Open Graph（社交分享）
- ✅ Twitter Card
- ✅ 动态标题模板
- ✅ Canonical URL
- ✅ Sitemap + Robots.txt

---

## 🎯 产品边界（永远不做）

以下功能**永远不实现**，即使用户要求：

### 边界一：交出选择权
❌ 智能排序 / AI推荐  
❌ 团队协作 / 任务分配  
❌ 自动优先级调整

### 边界二：扩容器
❌ 无限分类 / 标签系统  
❌ 批量操作 / 多视图切换  
❌ 复杂统计 / 周月报表

### 边界三：创造新焦虑源
❌ 排行榜 / 社交激励  
❌ 打卡 / 习惯养成系统  
❌ 番茄钟 / 强制计时  
❌ 深度日历集成

---

## 🤝 贡献指南

欢迎贡献！但请注意：

1. **理解产品哲学**：阅读 [CLAUDE.md](CLAUDE.md) 了解设计原则
2. **遵循设计边界**：不添加违反核心理念的功能
3. **保持极简**：优先简洁而非过度设计
4. **中文注释**：所有代码注释使用中文

---

## 📄 许可证

MIT License

---

## 👨‍💻 作者

[@caisuqing666](https://github.com/caisuqing666)

---

## 🙏 致谢

- 设计灵感：纸质笔记本的温度感
- 技术栈：Next.js、React、Tailwind CSS
- AI 协作：Claude Code（移动端优化、测试）

---

<div align="center">

**记住**：这个产品的成功不在于用户做了多少，  
而在于用户是否在容量内完成，并获得安心感。

Made with ❤️ for those who are exhausted by being productive.

</div>
