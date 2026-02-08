/**
 * 数据类型定义
 * 基于 BRD 附录A 的数据结构设计
 */

// 任务接口
export interface Task {
  id: string;
  content: string;
  completed: boolean;
  createdAt: string;
}

// 复盘记录接口
export interface Review {
  date: string;
  tasks: Task[];
  note?: string; // 一句话记录（可选）
}

// 应用状态接口
export interface AppState {
  // 今日三件事
  today: {
    date: string;
    tasks: Task[]; // 最多3个
  };
  // Tomorrow Pool（焦虑转移池）
  tomorrowPool: Task[];
  // 复盘记录（最近30天）
  reviews: Review[];
  // 首次使用标记
  isFirstTime: boolean;
  // 第一次被拒绝标记
  hasSeenRejection: boolean;
}

// Action类型
export type AppAction =
  | { type: 'ADD_TO_TODAY'; payload: Task }
  | { type: 'ADD_TO_POOL'; payload: Task }
  | { type: 'MOVE_TO_TODAY'; payload: string } // taskId
  | { type: 'TOGGLE_TASK'; payload: string } // taskId
  | { type: 'DELETE_FROM_POOL'; payload: string } // taskId
  | { type: 'SAVE_REVIEW'; payload: { note?: string } }
  | { type: 'START_NEW_DAY' }
  | { type: 'MARK_FIRST_TIME_DONE' }
  | { type: 'MARK_REJECTION_SEEN' }
  | { type: 'LOAD_STATE'; payload: AppState };
