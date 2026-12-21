import { load } from 'outstatic/server'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog | Kalki Wellness',
    description: 'Kalki Wellness Blog：瑜伽、頌缽療癒與身心健康分享。',
    openGraph: {
        type: 'website',
        siteName: 'Kalki Wellness',
        title: 'Blog | Kalki Wellness',
        description: 'Kalki Wellness Blog：瑜伽、頌缽療癒與身心健康分享。',
        url: 'https://www.kalkiwellness.com/blog',
    },
}

type BlogPost = {
    title: string
    description?: string
    coverImage?: string
    category?: string
    authorName?: string
    publishedAt?: string
    slug: string
}

async function getPosts() {
    const db = await load()
    const posts = await db
        .find({ collection: 'blog', status: 'published' })
        .project(['title', 'description', 'coverImage', 'category', 'authorName', 'publishedAt', 'slug'])
        .sort({ publishedAt: -1 })
        .toArray()

    return posts
}

function formatDate(value?: string) {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString('zh-Hant-HK', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default async function BlogPage() {
    const posts = await getPosts() as unknown as BlogPost[]

    return (
        <div className="min-h-screen pt-24 px-6 md:px-12 bg-cream text-charcoal">
            <Navbar />
            <div className="max-w-6xl mx-auto py-12">
                <h1 className="text-4xl md:text-6xl font-serif mb-12 text-center text-primary">Blog <span className="block text-lg font-sans text-stone-400 mt-4 tracking-widest uppercase">Journal</span></h1>

                {posts.length === 0 && (
                    <div className="text-center py-12 bg-white/50 rounded-xl border border-stone-100 max-w-4xl mx-auto">
                        <p className="text-stone-500 text-lg">目前尚未有文章</p>
                        <p className="text-stone-400 text-sm mt-2">請密切關注我們的最新分享</p>
                    </div>
                )}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map(post => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 overflow-hidden flex flex-col">
                            <div className="h-52 bg-stone-200 overflow-hidden relative">
                                {post.coverImage ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="absolute inset-0 bg-stone-100 flex items-center justify-center text-stone-300">
                                        <span className="font-serif text-2xl">Kalki Wellness</span>
                                    </div>
                                )}
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400 mb-3">
                                    {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                                    {post.category && (
                                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold tracking-wider rounded-full">{post.category}</span>
                                    )}
                                </div>
                                <h2 className="text-xl font-serif text-charcoal mb-3">{post.title}</h2>
                                {post.description && (
                                    <p className="text-stone-600 leading-relaxed text-sm whitespace-pre-line">{post.description}</p>
                                )}
                                <span className="mt-auto pt-6 text-primary text-sm font-bold tracking-widest">閱讀更多 →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <div className="-mx-6 md:-mx-12"><Footer /></div>
        </div>
    )
}
