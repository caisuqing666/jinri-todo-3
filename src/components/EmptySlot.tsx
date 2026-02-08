'use client';

interface EmptySlotProps {
  label: string;
  onClick?: () => void;
}

/**
 * 空白任务槽 - 重新设计
 * 视觉理念：虚线框 + 精致的标签排版
 */
export default function EmptySlot({ label, onClick }: EmptySlotProps) {
  return (
    <button
      onClick={onClick}
      className="empty-slot w-full text-left group"
      aria-label={`添加${label}`}
    >
      <div className="flex items-center justify-between w-full">
        {/* 标签 - 优化排版 */}
        <span
          className="text-sm text-ink-lighter group-hover:text-accent transition-all duration-300 font-medium"
          style={{
            fontFamily: "'DM Mono', monospace",
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          {label}
        </span>

        {/* 装饰性加号 - 增强动画 */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          className="text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
    </button>
  );
}
