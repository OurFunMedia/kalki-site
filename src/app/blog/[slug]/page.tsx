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

export async function generateStaticParams() {
    const db = await load()
    const posts = await db
        .find({ collection: 'blog', status: 'published' })
        .project(['slug'])
        .toArray() as unknown as { slug: string }[]
    return posts.map((post) => ({ slug: post.slug }))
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

async function getSuggestedPosts(current: BlogPost) {
    const db = await load()
    const posts = await db
        .find({ collection: 'blog', status: 'published' })
        .project(['title', 'description', 'coverImage', 'category', 'publishedAt', 'slug'])
        .sort({ publishedAt: -1 })
        .toArray() as unknown as BlogPost[]

    const others = posts.filter((p) => p.slug !== current.slug)
    const sameCategory = current.category
        ? others.filter((p) => p.category === current.category)
        : []
    const rest = others.filter((p) => !sameCategory.includes(p))
    return [...sameCategory, ...rest].slice(0, 3)
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)
    if (!post) notFound()
    const suggested = await getSuggestedPosts(post)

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
                            h1: ({ children }) => <h1 className="text-3xl font-serif text-charcoal mt-10 mb-4">{children}</h1>,
                            hr: () => <hr className="my-10 border-stone-200" />,
                            h2: ({ children }) => <h2 className="text-2xl font-serif text-charcoal mt-10 mb-4">{children}</h2>,
                            h3: ({ children }) => <h3 className="text-xl font-serif text-charcoal mt-8 mb-3">{children}</h3>,
                            p: ({ children }) => <p className="mb-5">{children}</p>,
                            ul: ({ children }) => <ul className="list-disc pl-6 mb-5 space-y-2">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal pl-6 mb-5 space-y-2">{children}</ol>,
                            a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80">{children}</a>,
                            pre: ({ children }) => <pre className="bg-sand rounded-xl p-5 my-6 overflow-x-auto text-sm leading-relaxed">{children}</pre>,
                            code: ({ children }) => <code className="bg-sand px-1.5 py-0.5 rounded text-sm">{children}</code>,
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

            {suggested.length > 0 && (
                <section className="max-w-6xl mx-auto pb-16">
                    <h2 className="text-2xl md:text-3xl font-serif text-primary text-center mb-8">建議閱讀 <span className="block text-sm font-sans text-stone-400 mt-2 tracking-widest uppercase">Suggested Reading</span></h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {suggested.map((item) => (
                            <Link key={item.slug} href={`/blog/${item.slug}`} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 overflow-hidden flex flex-col">
                                <div className="h-44 bg-stone-200 overflow-hidden relative">
                                    {item.coverImage ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="absolute inset-0 bg-stone-100 flex items-center justify-center text-stone-300">
                                            <span className="font-serif text-xl">Kalki Wellness</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400 mb-3">
                                        {item.publishedAt && <span>{formatDate(item.publishedAt)}</span>}
                                        {item.category && (
                                            <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold tracking-wider rounded-full">{item.category}</span>
                                        )}
                                    </div>
                                    <h3 className="text-lg font-serif text-charcoal mb-3">{item.title}</h3>
                                    {item.description && (
                                        <p className="text-stone-600 leading-relaxed text-sm whitespace-pre-line">{item.description}</p>
                                    )}
                                    <span className="mt-auto pt-6 text-primary text-sm font-bold tracking-widest">閱讀更多 →</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
            <div className="-mx-6 md:-mx-12"><Footer /></div>
        </div>
    )
}
