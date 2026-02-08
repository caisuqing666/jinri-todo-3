'use client';

import { useApp } from '@/contexts/AppContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/utils/helpers';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';

/**
 * 每日复盘页面 - 重新设计
 * 对应 BRD §4.3 的7个关键时刻
 *
 * 核心设计原则：
 * 1. 主动触发，不强制弹出
 * 2. 只有完成/未完成两种状态，不显示效率指标
 * 3. 未完成不标红、不要求解释
 * 4. 复盘后无"下一步指令"
 * 5. 让"已经完成的部分"被真实地承认
 *
 * 视觉理念：纸质笔记 + 沉静的回顾氛围
 */
export default function ReviewPage() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const { today, reviews } = state;
  const completedCount = today.tasks.filter((t) => t.completed).length;

  // 保存复盘
  const handleSaveReview = () => {
    dispatch({
      type: 'SAVE_REVIEW',
      payload: { note: note.trim() || undefined },
    });
    setIsSaved(true);
  };

  // 完成复盘，返回首页
  const handleFinish = () => {
    if (!isSaved && (note.trim() || completedCount > 0)) {
      handleSaveReview();
    }
    router.push('/');
  };

  // 获取最近7天的复盘记录
  const recentReviews = reviews.slice(0, 7);

  // 格式化日期
  const dateObj = new Date(today.date);
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekday = weekdays[dateObj.getDay()];

  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* 面包屑导航 - SEO 优化 */}
        <Breadcrumb
          items={[
            { label: '首页', href: '/' },
            { label: '今日回顾', href: '/review' },
          ]}
        />

        {/* 顶部：标题和日期 */}
        <header className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h1
              className="text-4xl font-light tracking-tight"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '-0.02em'
              }}
            >
              今日回顾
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

          {/* 日期显示 */}
          <div className="flex items-baseline gap-4">
            <span
              className="text-3xl font-light"
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)'
              }}
            >
              {month}.{day}
            </span>
            <span
              className="date-display"
              style={{ paddingBottom: '2px' }}
            >
              周{weekday}
            </span>
          </div>
        </header>

        {/* 今日任务回顾 */}
        <div className="mb-16">
          <h2
            className="text-xl font-light mb-8"
            style={{
              fontFamily: "'Crimson Pro', serif",
              letterSpacing: '0.01em'
            }}
          >
            今日三件
          </h2>

          <div className="space-y-3">
            {today.tasks.length > 0 ? (
              today.tasks.map((task, index) => (
                <div
                  key={task.id}
                  className="task-card"
                  style={{
                    animation: `fadeIn 0.4s ease ${index * 0.1}s backwards`
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* 完成状态（只展示，不可修改） */}
                    <div
                      className={`checkbox flex-shrink-0 ${
                        task.completed ? 'checked' : ''
                      }`}
                      style={{ pointerEvents: 'none' }}
                    >
                      {task.completed && (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>

                    {/* 任务内容（不加中划线，不标红） */}
                    <div
                      className={`flex-1 text-base ${
                        task.completed ? 'text-ink' : 'text-ink-light'
                      }`}
                      style={{
                        fontFamily: "'Crimson Pro', serif",
                        letterSpacing: '0.01em'
                      }}
                    >
                      {task.content}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div
                className="text-center py-16 text-ink-lighter"
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  letterSpacing: '0.01em',
                  fontSize: '15px'
                }}
              >
                今天没有添加任务
              </div>
            )}
          </div>

          {/* 完成情况（陈述式，不是评判） */}
          {today.tasks.length > 0 && (
            <div
              className="mt-8 text-center"
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '0.03em',
                fontSize: '14px',
                color: 'var(--color-ink-light)'
              }}
            >
              完成了 {completedCount} 件
            </div>
          )}
        </div>

        {/* 一句话记录（可选） */}
        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-6">
            <h2
              className="text-xl font-light"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '0.01em'
              }}
            >
              一句话记录
            </h2>
            <span
              className="text-sm text-ink-lighter"
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '0.03em'
              }}
            >
              可选
            </span>
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="如果你愿意，可以留下一句话。"
            className="input w-full resize-none"
            style={{
              minHeight: '120px',
              fontFamily: "'Crimson Pro', serif",
              letterSpacing: '0.01em',
              fontSize: '15px',
              lineHeight: '1.7'
            }}
            rows={4}
          />
        </div>

        {/* 完成按钮 */}
        <div className="flex gap-4 mb-16">
          <button
            onClick={handleSaveReview}
            className="btn-secondary flex-1 py-4"
            disabled={isSaved}
          >
            {isSaved ? '已保存' : '保存'}
          </button>
          <button
            onClick={handleFinish}
            className="btn-primary flex-1 py-4"
          >
            完成
          </button>
        </div>

        {/* 历史记录入口 */}
        {recentReviews.length > 0 && (
          <div className="pt-12 border-t border-border">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="link-card w-full block group"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-base font-normal"
                  style={{
                    fontFamily: "'Crimson Pro', serif",
                    letterSpacing: '0.01em'
                  }}
                >
                  历史回顾
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className={`text-ink-light transition-transform duration-250 ${
                    showHistory ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </button>

            {/* 历史记录列表 */}
            {showHistory && (
              <div
                className="mt-6 space-y-6"
                style={{
                  animation: 'fadeIn 0.35s ease'
                }}
              >
                {recentReviews.map((review, index) => {
                  const reviewDate = new Date(review.date);
                  const reviewMonth = reviewDate.getMonth() + 1;
                  const reviewDay = reviewDate.getDate();
                  const reviewWeekday = weekdays[reviewDate.getDay()];

                  return (
                    <div
                      key={review.date}
                      className="task-card"
                      style={{
                        animation: `slideUp 0.4s ease ${index * 0.08}s backwards`
                      }}
                    >
                      {/* 日期 */}
                      <div className="flex items-baseline gap-3 mb-5">
                        <span
                          className="text-lg font-light"
                          style={{
                            fontFamily: "'DM Mono', monospace",
                            letterSpacing: '-0.01em',
                            color: 'var(--color-ink)'
                          }}
                        >
                          {reviewMonth}.{reviewDay}
                        </span>
                        <span
                          className="text-sm text-ink-lighter"
                          style={{
                            fontFamily: "'DM Mono', monospace",
                            letterSpacing: '0.03em'
                          }}
                        >
                          周{reviewWeekday}
                        </span>
                      </div>

                      {/* 任务列表 */}
                      <div className="space-y-2 mb-4">
                        {review.tasks.map((task) => (
                          <div
                            key={task.id}
                            className="flex items-center gap-3"
                          >
                            <div
                              className={`w-4 h-4 rounded-full border flex-shrink-0 ${
                                task.completed
                                  ? 'border-accent bg-accent'
                                  : 'border-ink-lighter'
                              }`}
                            />
                            <span
                              className={`text-sm ${
                                task.completed ? 'text-ink' : 'text-ink-light'
                              }`}
                              style={{
                                fontFamily: "'Crimson Pro', serif",
                                letterSpacing: '0.01em'
                              }}
                            >
                              {task.content}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* 一句话记录 */}
                      {review.note && (
                        <div
                          className="text-sm text-ink-light pl-5 border-l-2 italic"
                          style={{
                            borderColor: 'var(--color-border)',
                            fontFamily: "'Crimson Pro', serif",
                            letterSpacing: '0.01em',
                            lineHeight: '1.6'
                          }}
                        >
                          {review.note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 动画样式 */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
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
