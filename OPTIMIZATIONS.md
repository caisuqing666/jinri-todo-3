# 优化记录

本文档记录了基于用户反馈的4项关键优化，每项优化都强化了BRD的核心设计理念。

---

## 优化1：强化"满额拒绝"的视觉暗示

### 问题
原来的实现中，满额时只在placeholder中提示"今日已满"，视觉信号不够强烈。

### 优化方案
**文件**: `src/components/AddTaskInput.tsx`

当达到 3/3 时：
- ✅ 添加按钮文字从"添加"变为"添加到Pool"
- ✅ 按钮样式从 `btn-primary`（实心）变为 `btn-secondary`（空心）
- ✅ 通过新增 `isFull` 属性来控制按钮状态

### 心理设计目的
**强化"物理上限"的感觉**，让用户清晰意识到：
- "这里已经装不下了"
- "新任务会去另一个地方"
- 这是**设计**，不是限制

### 代码关键点
```tsx
<button
  className={`btn px-6 whitespace-nowrap ${
    isFull ? 'btn-secondary' : 'btn-primary'
  }`}
>
  {isFull ? '添加到Pool' : '添加'}
</button>
```

---

## 优化2：区分"今日任务"与"明日池"的视觉权重

### 问题
原来的实现中，Tomorrow Pool 和今日回顾的入口在右上角，显得较为隐蔽。

### 优化方案
**文件**: `src/components/TodayView.tsx`

#### Tomorrow Pool 入口优化
- ✅ 从右上角移到**输入框下方**
- ✅ 设计为**卡片式入口**，而不是简单的链接
- ✅ 显示Pool中的任务数量（"X 件事在等待"）
- ✅ Hover时有清晰的视觉反馈

#### 今日回顾入口优化
- ✅ **条件显示**：只在完成至少一件任务后才显眼
- ✅ 完成前：完全隐藏，减少干扰
- ✅ 完成后：显示为独立的绿色强调卡片

### 心理设计目的
**低干扰的信息层级**：
- Tomorrow Pool：随时可见，但不强迫
- 今日回顾：时机到了才出现，不提前打扰

### 代码关键点
```tsx
{/* Tomorrow Pool：始终可见，但不强迫 */}
<div className="mt-8 pt-8 border-t border-border">
  <a href="/pool" className="flex items-center justify-between...">
    {/* 显示数量，但不催促 */}
  </a>
</div>

{/* 今日回顾：条件显示 */}
{hasCompletedAny && (
  <div className="mt-4">
    <a href="/review" className="...hover:border-accent...">
      今日回顾
    </a>
  </div>
)}
```

---

## 优化3：任务卡片的交互状态

### 问题
原来的实现中，完成状态的视觉反馈不够明显。

### 优化方案
**文件**: `src/components/TaskItem.tsx`

#### 完成状态的视觉变化
- ✅ **文字**：变淡 + 中划线
- ✅ **高度**：从 `py-4` 缩小到 `py-3`
- ✅ **透明度**：降到 60%
- ✅ **勾选框**：填充绿色（accent色）
- ✅ **动画**：300ms 的平滑过渡

#### 未完成状态
- ✅ 保持正常状态
- ✅ **不使用警告色**（避免给用户造成压力）

### 心理设计目的
**完成带来的视觉奖励**：
- 视觉上"腾出空间"（高度缩小）
- 让用户感受到"这件事可以放下了"
- 但不过度庆祝（符合克制的设计原则）

### 代码关键点
```tsx
<div
  className={`
    task-item flex items-center gap-4
    transition-all duration-300
    ${task.completed ? 'py-3 opacity-60' : 'py-4'}
  `}
>
  {/* 完成按钮填充绿色 */}
  <button
    className={`
      ${task.completed
        ? 'border-accent bg-accent'
        : 'border-foreground hover:bg-foreground hover:bg-opacity-10'
      }
    `}
  >
```

---

## 优化4：极端情况处理（空状态）

### 问题
原来的实现中，0/3 时只显示文字提示，缺少视觉引导。

### 优化方案
**文件**:
- `src/components/EmptySlot.tsx`（新组件）
- `src/components/TodayView.tsx`（集成空槽）

#### 空状态设计
- ✅ 显示3个**虚线边框的空白卡片**
- ✅ 分别标注"第一件"、"第二件"、"第三件"
- ✅ 点击空槽时，**自动聚焦输入框**
- ✅ Hover时，虚线变实（视觉反馈）

#### 动态渲染逻辑
```tsx
{/* 已有任务 */}
{today.tasks.map((task) => <TaskItem ... />)}

{/* 空槽（3 - taskCount 个） */}
{Array.from({ length: 3 - taskCount }).map((_, index) => (
  <EmptySlot
    label={getEmptySlotLabel(taskCount + index)}
    onClick={handleEmptySlotClick}
  />
))}
```

### 心理设计目的
**引导"价值判断"，而不是"填满列表"**：
- "第一件" → "如果今天只完成一件事，我希望是哪一件？"
- "第二件" → "这件事，真的值得占用我今天剩余的容量吗？"
- "第三件" → 同上

这正是 BRD §4.1 关键时刻 1-3 的视觉化呈现。

### 代码关键点
```tsx
// EmptySlot.tsx
export default function EmptySlot({ label, onClick }: EmptySlotProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-6 rounded-lg border-2 border-dashed border-border hover:border-muted transition-colors text-left group"
    >
      <div className="text-muted group-hover:text-foreground transition-colors">
        {label}
      </div>
    </button>
  );
}
```

---

## 优化效果总结

### 对应BRD的核心原则

| 优化项 | 对应BRD章节 | 强化的设计理念 |
|-------|------------|--------------|
| 优化1 | §4.1 关键时刻4 | 选择权回收 - "不是事情决定我，是我决定事情" |
| 优化2 | §4.2 + §4.3 | 低干扰流转 - "不引导任何'下一步'" |
| 优化3 | §4.1 关键时刻5 | 正向反馈 - "完成，本身就是成立的" |
| 优化4 | §4.1 关键时刻1-3 | 过滤器思维 - "今天不是要装满，而是要承诺" |

### 用户体验流程对比

#### 优化前
1. 进入页面 → 看到空白 + 文字提示
2. 添加3件事 → 尝试添加第4件 → 看到placeholder变化
3. Tomorrow Pool → 隐蔽在右上角
4. 完成任务 → 简单打勾

#### 优化后
1. 进入页面 → 看到3个虚线框（"第一件""第二件""第三件"）
2. 添加3件事 → 尝试添加第4件 → **按钮变成"添加到Pool"**（视觉强烈）
3. Tomorrow Pool → **显眼的卡片入口** + 数量提示
4. 完成任务 → **卡片缩小 + 腾出空间**

---

## 技术细节

### 新增组件
- `src/components/EmptySlot.tsx`

### 修改组件
- `src/components/TodayView.tsx` - 集成所有4项优化
- `src/components/AddTaskInput.tsx` - 添加 `isFull` 属性和 `ref` 支持
- `src/components/TaskItem.tsx` - 增强完成状态的视觉反馈

### 关键技术点
1. **forwardRef** - AddTaskInput支持ref，用于空槽点击时聚焦
2. **条件渲染** - 今日回顾根据 `hasCompletedAny` 条件显示
3. **动态数组渲染** - 根据 `3 - taskCount` 动态生成空槽
4. **平滑过渡** - 所有状态变化都有 300ms 的 `transition-all`

---

## 下一步建议

基于这些优化，以下功能可以继续完善：

1. **Tomorrow Pool 页面** - 保持同样的视觉语言和交互逻辑
2. **每日复盘页面** - 沿用"陈述式"的文案风格
3. **响应式优化** - 确保移动端也有同样清晰的视觉层级
4. **动画细节** - 可以考虑添加微妙的空槽 → 任务卡片的过渡动画

---

**所有优化均符合BRD的核心理念：过滤器思维、心理职责、低干扰流转。**
