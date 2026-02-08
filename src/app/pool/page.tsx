'use client';

import { useApp } from '@/contexts/AppContext';
import { useState } from 'react';
import { createTask } from '@/utils/helpers';
import TaskItem from '@/components/TaskItem';
import AddTaskInput from '@/components/AddTaskInput';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';

/**
 * Tomorrow Pool 页面 - 重新设计
 * 视觉理念：呼吸感 + 纸质列表
 */
export default function PoolPage() {
  const { state, dispatch } = useApp();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const { tomorrowPool, today } = state;
  const isTodayFull = today.tasks.length >= 3;

  const handleAddTask = (content: string) => {
    if (!content.trim()) return;
    const task = createTask(content);
    dispatch({ type: 'ADD_TO_POOL', payload: task });
  };

  const handleMoveToToday = (taskId: string) => {
    if (isTodayFull) {
      showTemporaryToast('今日已满（3/3），无法添加');
      return;
    }
    dispatch({ type: 'MOVE_TO_TODAY', payload: taskId });
    showTemporaryToast('已添加到今日');
  };

  const handleDeleteTask = (taskId: string) => {
    dispatch({ type: 'DELETE_FROM_POOL', payload: taskId });
  };

  const showTemporaryToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* 面包屑导航 - SEO 优化 */}
        <Breadcrumb
          items={[
            { label: '首页', href: '/' },
            { label: 'Tomorrow Pool', href: '/pool' },
          ]}
        />

        {/* 顶部：标题和返回 */}
        <header className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h1
              className="text-4xl font-light tracking-tight"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '-0.02em'
              }}
            >
              Tomorrow Pool
            </h1>
            <Link
              href="/"
              className="text-sm text-ink-light hover:text-ink transition-colors"
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '0.05em'
              }}
            >
              返回今日
            </Link>
          </div>

          {/* 说明文字 */}
          <p
            className="text-base text-ink-light leading-relaxed"
            style={{
              fontFamily: "'Crimson Pro', serif",
              letterSpacing: '0.01em'
            }}
          >
            这些事被记住了，但不需要现在处理。
          </p>
        </header>

        {/* Pool 任务列表 */}
        <div className="space-y-4 mb-12">
          {tomorrowPool.length > 0 ? (
            tomorrowPool.map((task, index) => (
              <div
                key={task.id}
                className="flex items-center gap-3"
                style={{
                  animation: `slideIn 0.4s ease ${index * 0.05}s backwards`
                }}
              >
                {/* 移到今日按钮 */}
                <button
                  onClick={() => handleMoveToToday(task.id)}
                  disabled={isTodayFull}
                  className={`
                    flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center
                    transition-all duration-200
                    ${
                      isTodayFull
                        ? 'border-border opacity-30 cursor-not-allowed'
                        : 'border-ink hover:bg-ink hover:text-white'
                    }
                  `}
                  aria-label="移到今日"
                  title={isTodayFull ? '今日已满' : '移到今日'}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                {/* 任务卡片 */}
                <div className="flex-1">
                  <TaskItem
                    task={task}
                    onToggle={() => {}}
                    hideToggle={true}
                    showDelete={true}
                    onDelete={() => handleDeleteTask(task.id)}
                  />
                </div>
              </div>
            ))
          ) : (
            /* 空状态 */
            <div
              className="text-center py-20"
              style={{
                border: '1px dashed var(--color-border)',
                borderRadius: '8px'
              }}
            >
              <p
                className="text-base text-ink-lighter mb-2"
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  letterSpacing: '0.01em'
                }}
              >
                暂无任务
              </p>
              <p
                className="text-sm text-ink-lighter"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: '0.03em'
                }}
              >
                当今日已满时，新任务会自动进入这里
              </p>
            </div>
          )}
        </div>

        {/* 添加任务输入框 */}
        <div className="mb-16">
          <AddTaskInput
            onAdd={handleAddTask}
            placeholder="添加到 Tomorrow Pool"
          />
        </div>

        {/* 今日状态提示 */}
        <div className="pt-12 border-t border-border">
          <Link href="/" className="link-card block">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-base font-normal mb-1">今日三件</div>
                <div
                  className="text-sm text-ink-lighter font-mono"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {isTodayFull
                    ? '已满（3/3）'
                    : `还可以添加 ${3 - today.tasks.length} 件`}
                </div>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                className="text-ink-light"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </div>
          </Link>
        </div>
      </div>

      {/* Toast 提示 */}
      {showToast && (
        <div
          className="toast fixed bottom-8 left-1/2 z-50"
          style={{
            transform: 'translateX(-50%)'
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* 动画 */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
