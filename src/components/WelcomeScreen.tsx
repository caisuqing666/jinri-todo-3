'use client';

import { useApp } from '@/contexts/AppContext';

/**
 * 首次欢迎页 - 重新设计
 * 视觉理念：印刷美学 + 呼吸感留白
 */
export default function WelcomeScreen() {
  const { dispatch } = useApp();

  const handleStart = () => {
    dispatch({ type: 'MARK_FIRST_TIME_DONE' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-paper">
      <div className="max-w-lg w-full">
        {/* 主标题 - 印刷风格 */}
        <div className="text-center mb-16">
          <h1
            className="text-6xl font-light tracking-tight mb-4"
            style={{
              fontFamily: "'Crimson Pro', serif",
              letterSpacing: '-0.02em',
              lineHeight: '1.1'
            }}
          >
            今日三件
          </h1>
          <div
            className="h-px w-24 mx-auto"
            style={{
              background: 'linear-gradient(90deg, transparent, #1A1A1A 50%, transparent)'
            }}
          />
        </div>

        {/* 核心立场 - 垂直节奏 */}
        <div className="space-y-8 mb-16">
          {[
            '你不需要把所有事情放进来',
            '你今天不需要"规划好一切"',
            '今天，只会发生三次承诺'
          ].map((text, index) => (
            <div
              key={index}
              className="relative pl-8"
              style={{
                animation: `fadeIn 0.6s ease ${index * 0.15}s backwards`
              }}
            >
              {/* 装饰性序号 */}
              <div
                className="absolute left-0 top-1 font-mono text-xs text-ink-lighter"
                style={{ letterSpacing: '0.1em' }}
              >
                {(index + 1).toString().padStart(2, '0')}
              </div>

              {/* 文字 */}
              <p
                className="text-lg leading-relaxed text-ink"
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  letterSpacing: '0.01em'
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* 开始按钮 */}
        <div className="text-center mb-12">
          <button
            onClick={handleStart}
            className="btn px-12 py-4 text-base"
            style={{
              animation: 'fadeIn 0.6s ease 0.6s backwards'
            }}
          >
            开始
          </button>
        </div>

        {/* 副标题 */}
        <div
          className="text-center"
          style={{
            animation: 'fadeIn 0.6s ease 0.75s backwards'
          }}
        >
          <p
            className="text-sm text-ink-light italic"
            style={{ letterSpacing: '0.05em' }}
          >
            在容量内，做对的事
          </p>
        </div>
      </div>

      {/* 淡入动画 */}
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
