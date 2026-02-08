/**
 * 数据持久化
 * 使用 localforage 统一 LocalStorage 和 IndexedDB
 */

import localforage from 'localforage';
import { AppState } from '@/types';

// 配置 localforage
localforage.config({
  name: 'jinri-sanjian',
  storeName: 'app_data',
  description: '今日三件 - 本地数据存储',
});

const STATE_KEY = 'app_state';

/**
 * 保存应用状态
 */
export async function saveState(state: AppState): Promise<void> {
  try {
    await localforage.setItem(STATE_KEY, state);
  } catch (error) {
    console.error('保存数据失败:', error);
  }
}

/**
 * 加载应用状态
 */
export async function loadState(): Promise<AppState | null> {
  try {
    const state = await localforage.getItem<AppState>(STATE_KEY);
    return state;
  } catch (error) {
    console.error('加载数据失败:', error);
    return null;
  }
}

/**
 * 清空所有数据（仅用于开发/测试）
 */
export async function clearAllData(): Promise<void> {
  try {
    await localforage.clear();
    console.log('所有数据已清空');
  } catch (error) {
    console.error('清空数据失败:', error);
  }
}
