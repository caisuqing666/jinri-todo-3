# SEO 实施指南

本文档说明如何完成 P0 优先级的 SEO 优化。

## ✅ 已完成的修复

### 1. robots.txt
**文件**: `public/robots.txt`
**状态**: ✅ 已创建
**说明**: 配置了爬虫规则，指向 sitemap

### 2. XML Sitemap
**文件**: `src/app/sitemap.ts`
**状态**: ✅ 已创建
**说明**:
- 首页 priority = 1.0（最高）
- 内页 priority = 0.5（降低权重）
- 访问地址: `https://jinri3.com/sitemap.xml`

### 3. Meta Tags 优化
**文件**: `src/app/layout.tsx`
**状态**: ✅ 已完成
**包含内容**:
- ✅ Open Graph tags (社交分享)
- ✅ Twitter Card
- ✅ Canonical URL
- ✅ Keywords
- ✅ Robots directives

### 4. 内页 Metadata
**文件**:
- `src/app/pool/metadata.ts`
- `src/app/review/metadata.ts`
**状态**: ✅ 已创建

### 5. 面包屑导航（SEO 增强）
**文件**: `src/components/Breadcrumb.tsx`
**状态**: ✅ 已创建
**SEO 特性**:
- ✅ Schema.org BreadcrumbList 结构化数据
- ✅ 所有内页都链接回首页
- ✅ 语义化 HTML (nav, ol, li)

**已集成到**:
- ✅ `/pool` 页面
- ✅ `/review` 页面

### 6. PWA Manifest
**文件**: `public/manifest.json`
**状态**: ✅ 已创建

---

## ⏳ 待完成的任务

### 1. 创建 OG 图片
**优先级**: 🔴 HIGH
**文件**: `public/og-image.png`
**尺寸**: 1200×630 px
**设计建议**:
```
背景: #FDFDFB (纸质感)
主标题: 今日三件（大字号）
副标题: 在容量内，做对的事
视觉元素: 简洁的 3 个圆点或方框
字体: DM Mono / Crimson Pro
```

**工具推荐**:
- Figma
- Canva
- Photoshop

### 2. 创建 Favicon 和 PWA 图标
**优先级**: 🟡 MEDIUM
**文件**:
- `public/favicon.ico`
- `public/icon-192.png`
- `public/icon-512.png`

**设计建议**:
```
主色: #2D5F4F (accent 色)
图形: 数字 "3" 或三个点
背景: 白色/透明
```

### 3. 配置环境变量
**文件**: `.env.local`
**内容**:
```bash
NEXT_PUBLIC_BASE_URL=https://jinri3.com
```

---

## 📊 SEO 验证清单

### 本地验证
- [ ] 访问 `http://localhost:3000/sitemap.xml` 确认 sitemap 正常
- [ ] 访问 `http://localhost:3000/robots.txt` 确认 robots.txt 正常
- [ ] 查看页面源代码，确认 meta tags 存在
- [ ] 检查面包屑导航是否正确显示

### 上线后验证
- [ ] Google Search Console 提交 sitemap
- [ ] 使用 [Rich Results Test](https://search.google.com/test/rich-results) 验证结构化数据
- [ ] 使用 [PageSpeed Insights](https://pagespeed.web.dev/) 检查性能
- [ ] 使用 [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) 验证 OG tags
- [ ] 使用 [Twitter Card Validator](https://cards-dev.twitter.com/validator) 验证 Twitter Card

---

## 🎯 SEO 权重传递策略

### 内链结构分析

**首页** (`/`)
- 被链接次数: **5次**
  1. Pool 页面面包屑
  2. Pool 页面底部卡片
  3. Review 页面面包屑
  4. Review 页面顶部"返回今日"
  5. Sitemap (priority 1.0)

**Pool 页面** (`/pool`)
- 被链接次数: **1次**
  1. 首页底部 Tomorrow Pool 卡片

**Review 页面** (`/review`)
- 被链接次数: **1次**
  1. 首页底部"今日回顾"（条件显示）

### 权重分配
```
首页获得的内链权重: 71% (5/7)
Pool 页面:             14% (1/7)
Review 页面:           14% (1/7)
```

✅ **符合目标**: 集全站之力推首页权重

---

## 🚀 部署后下一步

### Google Search Console 设置
1. 访问 [Google Search Console](https://search.google.com/search-console)
2. 添加网站域名 `jinri3.com`
3. 验证所有权（DNS TXT 记录）
4. 提交 sitemap: `https://jinri3.com/sitemap.xml`
5. 请求抓取首页

### Google Analytics 4 设置
1. 创建 GA4 账户
2. 安装 measurement ID
3. 设置转化事件:
   - 添加任务
   - 完成任务
   - 访问 Tomorrow Pool
   - 访问今日回顾

---

## 📈 预期 SEO 改进时间表

| 时间 | 预期效果 |
|------|---------|
| 1-3 天 | Google 开始爬取 sitemap |
| 1 周 | 首页被索引 |
| 2 周 | 内页被索引 |
| 1 个月 | 首页开始获得排名 |
| 3 个月 | 目标关键词进入前 50 |
| 6 个月 | 目标关键词进入前 20 |

---

## 🔍 目标关键词建议

### 主关键词（首页）
- 今日三件
- 极简待办清单
- 简单任务管理
- 三件事清单
- 专注力工具

### 长尾关键词
- 每天只做三件事的应用
- 防止任务清单焦虑的工具
- 极简主义待办事项
- 提升专注力的任务管理
- 保护心理容量的清单应用

---

**最后更新**: 2026-02-08
**维护者**: Claude Code
