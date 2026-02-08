'use client';

import { useApp } from '@/contexts/AppContext';
import { useState, useRef } from 'react';
import { createTask, formatDate } from '@/utils/helpers';
import TaskItem from './TaskItem';
import AddTaskInput from './AddTaskInput';
import RejectionModal from './RejectionModal';
import EmptySlot from './EmptySlot';

/**
 * 今日三件主视图 - 重新设计
 * 视觉理念：呼吸感留白 + 印刷美学
 */
export default function TodayView() {
  const { state, dispatch } = useApp();
  const [showRejection, setShowRejection] = useState(false);
  const [rejectedTaskContent, setRejectedTaskContent] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const { today } = state;
  const taskCount = today.tasks.length;
  const isFull = taskCount >= 3;
  const completedCount = today.tasks.filter((t) => t.completed).length;
  const hasCompletedAny = completedCount > 0;

  const handleAddTask = (content: string) => {
    if (!content.trim()) return;

    if (isFull) {
      if (!state.hasSeenRejection) {
        setRejectedTaskContent(content);
        setShowRejection(true);
      } else {
        const task = createTask(content);
        dispatch({ type: 'ADD_TO_POOL', payload: task });
      }
    } else {
      const task = createTask(content);
      dispatch({ type: 'ADD_TO_TODAY', payload: task });
    }
  };

  const handleToggleTask = (taskId: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: taskId });
  };

  const handleCloseRejection = () => {
    if (rejectedTaskContent) {
      const task = createTask(rejectedTaskContent);
      dispatch({ type: 'ADD_TO_POOL', payload: task });
    }
    setShowRejection(false);
    setRejectedTaskContent('');
    dispatch({ type: 'MARK_REJECTION_SEEN' });
  };

  const handleEmptySlotClick = () => {
    inputRef.current?.focus();
  };

  const getEmptySlotLabel = (index: number) => {
    const labels = ['第一件', '第二件', '第三件'];
    return labels[index];
  };

  // 格式化日期 - 提取月日和星期
  const dateObj = new Date(today.date);
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekday = weekdays[dateObj.getDay()];

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* 顶部：日期排版 - 移动端优化 */}
        <header className="mb-12 sm:mb-16">
          {/* 日期 - 印刷风格 */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-baseline gap-3 sm:gap-4 mb-2 sm:mb-3">
              <h1
                className="text-5xl sm:text-6xl font-light tracking-tight"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: '-0.03em',
                  lineHeight: '1'
                }}
              >
                {month}.{day}
              </h1>
              <span
                className="date-display"
                style={{ paddingBottom: '6px' }}
              >
                周{weekday}
              </span>
            </div>

            {/* 装饰线 - 增强视觉 */}
            <div
              className="h-0.5 w-16 sm:w-24 rounded-full"
              style={{
                background: 'linear-gradient(90deg, var(--color-accent), transparent)',
                opacity: 0.6
              }}
            />
          </div>

          {/* 计数 - 大号等宽数字 */}
          <div className="flex items-baseline gap-3">
            <span className="count-display">{taskCount}</span>
            <span
              className="text-2xl font-light text-ink-light font-mono"
              style={{
                paddingBottom: '8px',
                opacity: 0.7
              }}
            >
              / 3
            </span>
          </div>
        </header>

        {/* 任务列表区域 - 移动端优化间距 */}
        <div className="space-y-3 sm:space-y-5 mb-12 sm:mb-16">
          {today.tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => handleToggleTask(task.id)}
            />
          ))}

          {Array.from({ length: 3 - taskCount }).map((_, index) => (
            <EmptySlot
              key={`empty-${index}`}
              label={getEmptySlotLabel(taskCount + index)}
              onClick={handleEmptySlotClick}
            />
          ))}
        </div>

        {/* 添加任务输入 - 移动端固定底部 */}
        <div className="mb-16 sm:mb-20">
          <AddTaskInput
            ref={inputRef}
            onAdd={handleAddTask}
            isFull={isFull}
            placeholder={
              isFull
                ? '新任务将进入 Tomorrow Pool'
                : `还可以添加 ${3 - taskCount} 件`
            }
          />
        </div>

        {/* 底部导航区 - 移动端优化 */}
        <div className="space-y-3 sm:space-y-4 pt-12 sm:pt-16 border-t-2 border-border">
          {/* Tomorrow Pool 入口 */}
          <a
            href="/pool"
            className="link-card block"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-base font-medium mb-2">Tomorrow Pool</div>
                <div
                  className="text-sm text-ink-lighter font-mono"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {state.tomorrowPool.length > 0
                    ? `${state.tomorrowPool.length} 件事在等待`
                    : '暂无任务'}
                </div>
              </div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                className="text-accent transition-transform duration-300"
                style={{ transform: 'translateX(0)' }}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </a>

          {/* 今日回顾入口（条件显示） */}
          {hasCompletedAny && (
            <a
              href="/review"
              className="link-card block"
              style={{
                borderColor: 'var(--color-accent)',
                background: 'var(--color-accent-light)',
                animation: 'fadeIn 0.5s ease'
              }}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-base font-medium" style={{ color: 'var(--color-accent-dark)' }}>
                  今日回顾
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent-dark"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </a>
          )}
        </div>
      </div>

      {/* 拒绝提示弹窗 */}
      {showRejection && (
        <RejectionModal
          onClose={handleCloseRejection}
          taskContent={rejectedTaskContent}
        />
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
