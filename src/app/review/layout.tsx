import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '今日回顾',
  description: '回顾今天完成的任务，安心结束这一天',
  alternates: {
    canonical: '/review',
  },
  openGraph: {
    title: '今日回顾 | 今日三件',
    description: '回顾今天完成的任务，安心结束这一天',
    url: '/review',
  },
};

export default function ReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
