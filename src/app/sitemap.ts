import type { MetadataRoute } from 'next'
import { load } from 'outstatic/server'

const SITE_URL = 'https://www.kalkiwellness.com'

const STATIC_PAGES = [
    '',
    '/services',
    '/services/school',
    '/services/enterprise',
    '/services/ngo-seniors',
    '/classes',
    '/workshops',
    '/shop',
    '/shop/energy-products',
    '/ourteam',
    '/blog',
    '/about',
    '/inquiry',
    '/contact',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const db = await load()
    const posts = await db
        .find({ collection: 'blog', status: 'published' })
        .project(['slug', 'publishedAt'])
        .toArray() as unknown as { slug: string; publishedAt?: string }[]

    return [
        ...STATIC_PAGES.map((path) => ({
            url: `${SITE_URL}${path}`,
            changeFrequency: 'weekly' as const,
            priority: path === '' ? 1 : 0.8,
        })),
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
    ]
}
