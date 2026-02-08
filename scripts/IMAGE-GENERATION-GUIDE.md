# 图片生成指南

本指南说明如何生成并部署 OG 图片和 Favicon。

---

## 🎨 方法 1: 使用 HTML 生成器（推荐）

### 步骤 1: 生成 OG 图片

1. 在浏览器中打开文件:
   ```
   scripts/generate-og-image.html
   ```

2. 点击 **"💾 下载 OG 图片 (og-image.png)"** 按钮

3. 将下载的图片移动到:
   ```
   public/og-image.png
   ```

**预览效果**:
- 尺寸: 1200×630 px
- 背景: 纸质感 (#FDFDFB)
- 主标题: "今日三件" (大号黑色)
- 副标题: "在容量内，做对的事"
- 三个圆点装饰
- 底部: "极简待办清单应用"

---

### 步骤 2: 生成 Favicon 和 PWA 图标

1. 在浏览器中打开文件:
   ```
   scripts/generate-favicons.html
   ```

2. 点击 **"💾 下载所有图标"** 按钮
   - 会依次下载 3 个文件

3. 将下载的文件移动到 `public/` 目录:
   ```
   favicon.png    → 需要转换为 favicon.ico
   icon-192.png   ✅ 直接使用
   icon-512.png   ✅ 直接使用
   ```

**图标设计**:
- 背景色: #2D5F4F (主题色)
- 主元素: 白色数字 "3"
- 圆角矩形背景
- 底部三个小点装饰

---

### 步骤 3: 转换 Favicon.ico

**选项 A: 在线转换（推荐）**

1. 访问 [favicon.io](https://favicon.io/favicon-converter/)
2. 上传 `favicon.png` (32×32)
3. 下载转换后的 `favicon.ico`
4. 保存到 `public/favicon.ico`

**选项 B: 使用 ImageMagick**

```bash
# 安装 ImageMagick (macOS)
brew install imagemagick

# 转换
convert favicon.png -define icon:auto-resize=32,16 public/favicon.ico
```

---

## 🎨 方法 2: 使用 SVG（高级）

我已经创建了 SVG 版本的图标，可以直接使用：

```
public/icon.svg
```

**优点**:
- 矢量图，任意缩放不失真
- 文件小 (~500 bytes)
- 可以直接在 HTML 中使用

**转换为 PNG**（如果需要）:

```bash
# 使用 rsvg-convert
brew install librsvg

# 生成不同尺寸
rsvg-convert -w 192 -h 192 public/icon.svg > public/icon-192.png
rsvg-convert -w 512 -h 512 public/icon.svg > public/icon-512.png
rsvg-convert -w 32 -h 32 public/icon.svg > public/favicon.png
```

---

## ✅ 验证安装

### 检查文件是否存在

```bash
ls -lh public/

# 应该看到:
# og-image.png    (~50KB)
# favicon.ico     (~1-5KB)
# icon-192.png    (~3-10KB)
# icon-512.png    (~10-30KB)
# icon.svg        (~500B)
# manifest.json
# robots.txt
```

### 本地测试

1. 启动开发服务器:
   ```bash
   npm run dev
   ```

2. 访问页面并检查:
   - ✅ 浏览器标签页显示 favicon
   - ✅ 检查 `http://localhost:3000/og-image.png` 可访问
   - ✅ 检查 `http://localhost:3000/icon-192.png` 可访问

3. 使用开发者工具查看:
   ```
   右键 → 检查 → Network → 搜索 "favicon"
   ```

---

## 🔍 在线验证工具

### OG 图片验证

**Facebook Sharing Debugger**
```
https://developers.facebook.com/tools/debug/
```
输入: https://jinri3.com

**Twitter Card Validator**
```
https://cards-dev.twitter.com/validator
```
输入: https://jinri3.com

**LinkedIn Post Inspector**
```
https://www.linkedin.com/post-inspector/
```

### Favicon 验证

**Favicon Checker**
```
https://realfavicongenerator.net/favicon_checker
```

---

## 🎨 自定义设计（可选）

如果你想自己设计，可以修改 HTML 生成器中的参数：

### OG 图片自定义

编辑 `scripts/generate-og-image.html`:

```javascript
// 修改颜色
ctx.fillStyle = '#FDFDFB';  // 背景色
ctx.fillStyle = '#2D5F4F';  // 主题色

// 修改文字
ctx.fillText('今日三件', 600, 280);  // 主标题
ctx.fillText('在容量内，做对的事', 600, 380);  // 副标题

// 修改字体大小
ctx.font = '700 120px ...';  // 主标题字号
ctx.font = '400 42px ...';   // 副标题字号
```

### Favicon 自定义

编辑 `scripts/generate-favicons.html`:

```javascript
// 修改背景色
ctx.fillStyle = '#2D5F4F';  // 主题色

// 修改数字
ctx.fillText('3', size / 2, size / 2);

// 修改圆角
const radius = size * 0.15;  // 15% 圆角
```

---

## 📊 图片规格参考

| 文件 | 尺寸 | 用途 | 格式 |
|------|------|------|------|
| `og-image.png` | 1200×630 | 社交分享 | PNG |
| `favicon.ico` | 32×32, 16×16 | 浏览器标签 | ICO |
| `icon-192.png` | 192×192 | PWA 小图标 | PNG |
| `icon-512.png` | 512×512 | PWA 大图标 | PNG |
| `icon.svg` | 矢量 | 通用图标 | SVG |

---

## 🚀 部署后验证

### 1. 检查 Meta Tags

访问网站，查看源代码 (Ctrl/Cmd + U):

```html
<!-- 应该看到 -->
<meta property="og:image" content="https://jinri3.com/og-image.png" />
<link rel="icon" href="/favicon.ico" />
<link rel="manifest" href="/manifest.json" />
```

### 2. 测试社交分享

分享到微信/微博/Twitter，检查预览图是否正确显示。

### 3. 测试 PWA

在 Chrome 中:
1. 打开 DevTools
2. Application → Manifest
3. 检查图标是否正确加载

---

## 🐛 常见问题

### Q: OG 图片不显示？
**A**:
1. 清除社交平台缓存（Facebook Debugger "Scrape Again"）
2. 确认图片 URL 可公开访问
3. 检查图片尺寸是否为 1200×630

### Q: Favicon 不更新？
**A**:
1. 清除浏览器缓存 (Ctrl/Cmd + Shift + R)
2. 检查 `link rel="icon"` 是否正确
3. 确认文件路径正确

### Q: PWA 图标不显示？
**A**:
1. 检查 `manifest.json` 中的图标路径
2. 确认图标尺寸正确 (192×192, 512×512)
3. 使用 Chrome DevTools → Application → Manifest 验证

---

## 📝 完成清单

- [ ] 生成 OG 图片 (`public/og-image.png`)
- [ ] 生成 192×192 PWA 图标 (`public/icon-192.png`)
- [ ] 生成 512×512 PWA 图标 (`public/icon-512.png`)
- [ ] 转换 Favicon ICO (`public/favicon.ico`)
- [ ] 本地测试所有图标显示正常
- [ ] 部署到生产环境
- [ ] 使用 Facebook Debugger 验证 OG 图片
- [ ] 使用 Twitter Card Validator 验证
- [ ] 测试 PWA 安装体验

---

**生成时间**: 2026-02-08
**工具版本**: HTML5 Canvas
