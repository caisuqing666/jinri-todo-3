/**
 * 工具函数
 */

import { Task } from '@/types';

/**
 * 生成唯一ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 创建新任务
 */
export function createTask(content: string): Task {
  return {
    id: generateId(),
    content: content.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

/**
 * 获取今天的日期字符串（YYYY-MM-DD）
 */
export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * 格式化日期显示
 * @param dateString YYYY-MM-DD 格式
 * @returns 中文日期格式
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekday = weekdays[date.getDay()];

  return `${month}月${day}日 周${weekday}`;
}

/**
 * 检查是否为今天
 */
export function isToday(dateString: string): boolean {
  return dateString === getTodayString();
}
