'use client';

interface RejectionModalProps {
  onClose: () => void;
  taskContent: string;
}

/**
 * 拒绝提示弹窗 - 重新设计
 * 视觉理念：纸质卡片 + 克制的动画
 */
export default function RejectionModal({
  onClose,
  taskContent,
}: RejectionModalProps) {
  return (
    <>
      {/* 背景遮罩 */}
      <div
        className="fixed inset-0 flex items-center justify-center px-4 sm:px-6 z-50"
        style={{
          backgroundColor: 'rgba(26, 26, 26, 0.4)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.25s ease'
        }}
        onClick={onClose}
      >
        {/* 弹窗卡片 */}
        <div
          className="bg-white rounded-lg p-6 sm:p-10 max-w-md w-full shadow-paper-hover"
          style={{
            animation: 'modalIn 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 标题 */}
          <h2
            className="text-xl sm:text-2xl font-light mb-6 sm:mb-8"
            style={{
              fontFamily: "'Crimson Pro', serif",
              letterSpacing: '-0.01em'
            }}
          >
            今日已满
          </h2>

          {/* 内容 */}
          <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
            <p
              className="text-base leading-relaxed text-ink-light"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '0.01em'
              }}
            >
              今天只能为 3 件事负责。
            </p>

            {/* 任务内容 - 强调显示 */}
            <div
              className="pl-6 py-4 border-l-2"
              style={{ borderColor: 'var(--color-accent)' }}
            >
              <p
                className="text-base leading-relaxed"
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  letterSpacing: '0.01em',
                  color: 'var(--color-ink)'
                }}
              >
                {taskContent}
              </p>
            </div>

            <p
              className="text-base leading-relaxed text-ink-light"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '0.01em'
              }}
            >
              已经被记住，但不需要现在处理。
            </p>
          </div>

          {/* Tomorrow Pool 说明 */}
          <div
            className="p-4 sm:p-5 mb-6 sm:mb-8"
            style={{
              backgroundColor: 'var(--color-accent-light)',
              borderRadius: '4px'
            }}
          >
            <p
              className="text-sm leading-relaxed text-ink"
              style={{
                fontFamily: "'Crimson Pro', serif",
                letterSpacing: '0.01em'
              }}
            >
              它会进入{' '}
              <span
                className="font-mono font-medium"
                style={{ letterSpacing: '0.02em' }}
              >
                Tomorrow Pool
              </span>
              <br />
              你可以在任何时候查看，也可以在明天重新选择。
            </p>
          </div>

          {/* 确认按钮 */}
          <button
            onClick={onClose}
            className="btn-primary w-full py-3 sm:py-4"
          >
            明白了
          </button>
        </div>
      </div>

      {/* 动画样式 */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </>
  );
}
