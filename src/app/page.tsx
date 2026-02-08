'use client';

import { useApp } from '@/contexts/AppContext';
import { useEffect } from 'react';
import TodayView from '@/components/TodayView';
import WelcomeScreen from '@/components/WelcomeScreen';

export default function HomePage() {
  const { state, dispatch } = useApp();

  // 首次使用时显示欢迎页
  if (state.isFirstTime) {
    return <WelcomeScreen />;
  }

  return (
    <main className="min-h-screen bg-background">
      <TodayView />
    </main>
  );
}
