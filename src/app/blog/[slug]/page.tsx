import { load } from 'outstatic/server'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type BlogPost = {
    title: string
    description?: string
    coverImage?: string
    category?: string
    authorName?: string
    publishedAt?: string
    content?: string
    slug: string
}

async function getPost(slug: string) {
    const db = await load()
    const post = await db
        .find({ collection: 'blog', slug, status: 'published' })
        .project(['title', 'description', 'coverImage', 'category', 'authorName', 'publishedAt', 'content', 'slug'])
        .first()

    return post as unknown as BlogPost | null
}

function formatDate(value?: string) {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString('zh-Hant-HK', { year: 'numeric', month: 'long', day: 'numeric' })
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) return {}
    return {
        title: `${post.title} | Kalki Wellness Blog`,
        description: post.description || undefined,
        openGraph: {
            type: 'article',
            siteName: 'Kalki Wellness',
            title: post.title,
            description: post.description || undefined,
            url: `https://www.kalkiwellness.com/blog/${post.slug}`,
            publishedTime: post.publishedAt || undefined,
            authors: post.authorName ? [post.authorName] : undefined,
            images: post.coverImage ? [post.coverImage] : undefined,
        },
    }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) notFound()

    return (
        <div className="min-h-screen pt-24 px-6 md:px-12 bg-cream text-charcoal">
            <Navbar />
            <article className="max-w-3xl mx-auto py-12">
                <Link href="/blog" className="text-primary text-sm font-bold tracking-widest hover:opacity-80 transition-opacity">← 返回 Blog</Link>

                <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400 mt-8 mb-4">
                    {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                    {post.category && (
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold tracking-wider rounded-full">{post.category}</span>
                    )}
                    {post.authorName && <span>作者：{post.authorName}</span>}
                </div>

                <h1 className="text-3xl md:text-5xl font-serif text-primary leading-tight mb-8">{post.title}</h1>

                {post.coverImage && (
                    <div className="rounded-2xl overflow-hidden mb-10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={post.coverImage} alt={post.title} className="w-full h-auto object-cover" />
                    </div>
                )}

                <div className="text-stone-700 leading-loose">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            h2: ({ children }) => <h2 className="text-2xl font-serif text-charcoal mt-10 mb-4">{children}</h2>,
                            h3: ({ children }) => <h3 className="text-xl font-serif text-charcoal mt-8 mb-3">{children}</h3>,
                            p: ({ children }) => <p className="mb-5">{children}</p>,
                            ul: ({ children }) => <ul className="list-disc pl-6 mb-5 space-y-2">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal pl-6 mb-5 space-y-2">{children}</ol>,
                            a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80">{children}</a>,
                            blockquote: ({ children }) => <blockquote className="border-l-2 border-primary/40 pl-5 my-6 text-stone-600">{children}</blockquote>,
                            table: ({ children }) => (
                                <div className="overflow-x-auto my-6 rounded-xl border border-stone-200">
                                    <table className="w-full text-sm border-collapse">{children}</table>
                                </div>
                            ),
                            thead: ({ children }) => <thead className="bg-primary text-white">{children}</thead>,
                            th: ({ children }) => <th className="px-4 py-3 text-left font-bold whitespace-nowrap">{children}</th>,
                            td: ({ children }) => <td className="px-4 py-3 border-t border-stone-200 align-top">{children}</td>,
                            tr: ({ children }) => <tr className="even:bg-sand/60">{children}</tr>,
                            img: ({ src, alt }) => (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={typeof src === 'string' ? src : undefined} alt={alt || ''} className="rounded-2xl my-6 w-full h-auto" />
                            ),
                        }}
                    >
                        {post.content || ''}
                    </ReactMarkdown>
                </div>

                <div className="mt-14 pt-10 border-t border-stone-200 flex flex-col sm:flex-row gap-4">
                    <Link href="/blog" className="flex-1 text-center px-6 py-3 border border-primary text-primary text-sm font-bold tracking-widest rounded hover:bg-primary hover:text-white transition-colors">
                        返回 Blog
                    </Link>
                    <a
                        href={`https://wa.me/85268091683?text=${encodeURIComponent(`你好！我想查詢關於「${post.title}」`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-6 py-3 bg-primary text-white text-sm font-bold tracking-widest rounded hover:bg-opacity-90 transition-all"
                    >
                        WhatsApp 查詢
                    </a>
                </div>
            </article>
            <div className="-mx-6 md:-mx-12"><Footer /></div>
        </div>
    )
}
