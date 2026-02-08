'use client';

import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * 面包屑导航组件
 * SEO 优化：增强内页到首页的链接，集中权重
 */
export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      className="mb-4 sm:mb-6"
      aria-label="面包屑导航"
    >
      <ol
        className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {items.map((item, index) => (
          <li
            key={item.href}
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
            className="flex items-center gap-1.5 sm:gap-2"
          >
            {index > 0 && (
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                className="text-ink-lighter sm:w-3 sm:h-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            )}
            <Link
              href={item.href}
              itemProp="item"
              className={`${
                index === items.length - 1
                  ? 'text-ink-light pointer-events-none'
                  : 'text-ink-lighter hover:text-accent transition-colors'
              }`}
              style={{
                fontFamily: "'DM Mono', monospace",
                letterSpacing: '0.03em',
              }}
            >
              <span itemProp="name">{item.label}</span>
            </Link>
            <meta itemProp="position" content={String(index + 1)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
