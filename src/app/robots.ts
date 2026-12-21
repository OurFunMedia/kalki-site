import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/outstatic', '/api/', '/guide-w6k4x9', '/shop/cart'],
        },
        sitemap: 'https://www.kalkiwellness.com/sitemap.xml',
    }
}
