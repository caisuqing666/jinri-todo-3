'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction } from '@/types';
import { appReducer, initialState } from './appReducer';
import { loadState, saveState } from '@/lib/storage';

// Context类型
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

// 创建Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider组件
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // 初始化：从本地存储加载数据
  useEffect(() => {
    loadState().then((savedState) => {
      if (savedState) {
        dispatch({ type: 'LOAD_STATE', payload: savedState });
      }
    });
  }, []);

  // 状态变化时保存到本地存储
  useEffect(() => {
    if (state !== initialState) {
      saveState(state);
    }
  }, [state]);

  // 每天自动检查日期变更
  useEffect(() => {
    const checkNewDay = () => {
      const today = new Date().toISOString().split('T')[0];
      if (state.today.date && state.today.date !== today) {
        dispatch({ type: 'START_NEW_DAY' });
      }
    };

    // 每分钟检查一次日期变更
    const interval = setInterval(checkNewDay, 60000);
    // 立即检查一次
    checkNewDay();

    return () => clearInterval(interval);
  }, [state.today.date]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// 自定义Hook
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
