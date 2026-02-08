'use client';

import { useState, KeyboardEvent, forwardRef } from 'react';

interface AddTaskInputProps {
  onAdd: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
  isFull?: boolean;
}

/**
 * 添加任务输入框 - 重新设计
 * 视觉理念：纸质输入框 + 印刷风格按钮
 */
const AddTaskInput = forwardRef<HTMLInputElement, AddTaskInputProps>(
  function AddTaskInput(
    { onAdd, disabled = false, placeholder = '添加一件事', isFull = false },
    ref
  ) {
    const [value, setValue] = useState('');

    const handleSubmit = () => {
      if (value.trim()) {
        onAdd(value);
        setValue('');
      }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };

    return (
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="input flex-1"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="done"
          style={{
            fontFamily: "'Crimson Pro', serif"
          }}
          aria-label="添加新任务"
        />
        <button
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          className={`whitespace-nowrap w-full sm:w-auto ${
            isFull ? 'btn-secondary' : 'btn-primary'
          }`}
          style={{
            minWidth: 'auto',
            fontSize: '15px',
            fontFamily: "'DM Mono', monospace",
            letterSpacing: '0.02em'
          }}
          aria-label={isFull ? '添加到 Tomorrow Pool' : '添加到今日'}
        >
          {isFull ? '添加到Pool' : '添加'}
        </button>
      </div>
    );
  }
);

export default AddTaskInput;
