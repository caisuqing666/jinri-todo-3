import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tomorrow Pool',
  description: '记录那些被记住，但不需要现在处理的任务',
  alternates: {
    canonical: '/pool',
  },
  openGraph: {
    title: 'Tomorrow Pool | 今日三件',
    description: '记录那些被记住，但不需要现在处理的任务',
    url: '/pool',
  },
};

export default function PoolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
