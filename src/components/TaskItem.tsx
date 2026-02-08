'use client';

import { Task } from '@/types';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  showDelete?: boolean;
  onDelete?: () => void;
  hideToggle?: boolean;
}

/**
 * 任务项组件 - 重新设计
 * 视觉理念：纸质卡片 + 精致的交互
 */
export default function TaskItem({
  task,
  onToggle,
  showDelete = false,
  onDelete,
  hideToggle = false,
}: TaskItemProps) {
  return (
    <div
      className={`task-card flex items-center gap-3 sm:gap-6 ${
        task.completed ? 'completed' : ''
      }`}
    >
      {/* 完成按钮 - 增大触摸目标 */}
      {!hideToggle && (
        <button
          onClick={onToggle}
          className={`checkbox ${task.completed ? 'checked' : ''}`}
          aria-label={task.completed ? `标记未完成: ${task.content}` : `标记完成: ${task.content}`}
        >
          {task.completed && (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>
      )}

      {/* 任务内容 - 优化排版 */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-[15px] sm:text-base transition-all duration-300 ${
            task.completed
              ? 'line-through text-ink-light'
              : 'text-ink'
          }`}
          style={{
            fontFamily: "'Crimson Pro', serif",
            lineHeight: '1.75',
            letterSpacing: '0.01em'
          }}
        >
          {task.content}
        </p>
      </div>

      {/* 删除按钮（Tomorrow Pool） - 增大触摸目标 */}
      {showDelete && onDelete && (
        <button
          onClick={onDelete}
          className="flex-shrink-0 w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-ink-lighter hover:text-white hover:bg-accent transition-all duration-250"
          aria-label={`删除任务: ${task.content}`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
