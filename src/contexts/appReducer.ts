import { AppState, AppAction, Task } from '@/types';

// 初始状态
export const initialState: AppState = {
  today: {
    date: new Date().toISOString().split('T')[0],
    tasks: [],
  },
  tomorrowPool: [],
  reviews: [],
  isFirstTime: true,
  hasSeenRejection: false,
};

// 生成唯一ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Reducer函数
export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_TODAY': {
      // 硬限制：最多3件事
      if (state.today.tasks.length >= 3) {
        console.warn('今日已满，无法添加更多任务');
        return state;
      }
      return {
        ...state,
        today: {
          ...state.today,
          tasks: [...state.today.tasks, action.payload],
        },
      };
    }

    case 'ADD_TO_POOL': {
      return {
        ...state,
        tomorrowPool: [...state.tomorrowPool, action.payload],
      };
    }

    case 'MOVE_TO_TODAY': {
      // 硬限制：最多3件事
      if (state.today.tasks.length >= 3) {
        console.warn('今日已满，无法添加更多任务');
        return state;
      }

      const task = state.tomorrowPool.find((t) => t.id === action.payload);
      if (!task) return state;

      return {
        ...state,
        today: {
          ...state.today,
          tasks: [...state.today.tasks, task],
        },
        tomorrowPool: state.tomorrowPool.filter((t) => t.id !== action.payload),
      };
    }

    case 'TOGGLE_TASK': {
      return {
        ...state,
        today: {
          ...state.today,
          tasks: state.today.tasks.map((task) =>
            task.id === action.payload
              ? { ...task, completed: !task.completed }
              : task
          ),
        },
      };
    }

    case 'DELETE_FROM_POOL': {
      return {
        ...state,
        tomorrowPool: state.tomorrowPool.filter((t) => t.id !== action.payload),
      };
    }

    case 'SAVE_REVIEW': {
      const review = {
        date: state.today.date,
        tasks: state.today.tasks,
        note: action.payload.note,
      };

      // 保留最近30天的复盘记录
      const updatedReviews = [review, ...state.reviews].slice(0, 30);

      return {
        ...state,
        reviews: updatedReviews,
      };
    }

    case 'START_NEW_DAY': {
      // 未完成的任务移到Tomorrow Pool
      const uncompletedTasks = state.today.tasks
        .filter((task) => !task.completed)
        .map((task) => ({ ...task, completed: false }));

      return {
        ...state,
        today: {
          date: new Date().toISOString().split('T')[0],
          tasks: [],
        },
        tomorrowPool: [...uncompletedTasks, ...state.tomorrowPool],
      };
    }

    case 'MARK_FIRST_TIME_DONE': {
      return {
        ...state,
        isFirstTime: false,
      };
    }

    case 'MARK_REJECTION_SEEN': {
      return {
        ...state,
        hasSeenRejection: true,
      };
    }

    case 'LOAD_STATE': {
      return action.payload;
    }

    default:
      return state;
  }
}
