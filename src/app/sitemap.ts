import { MetadataRoute } from 'next'

/**
 * SEO Sitemap 配置
 * 策略：集全站之力推首页权重
 *
 * Priority 分配：
 * - 首页: 1.0 (最高权重)
 * - 内页: 0.5 (降低权重，突出首页)
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://jinri3.com'
  const now = new Date()

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,  // 首页最高权重
    },
    {
      url: `${baseUrl}/pool`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.5,  // 内页权重降低
    },
    {
      url: `${baseUrl}/review`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.5,  // 内页权重降低
    },
  ]
}
