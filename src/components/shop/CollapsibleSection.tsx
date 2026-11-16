import { type ReactNode } from 'react'

type Props = {
    title: string
    children: ReactNode
    defaultOpen?: boolean
}

export default function CollapsibleSection({ title, children, defaultOpen = false }: Props) {
    return (
        <details className="group border-b border-stone-200" open={defaultOpen}>
            <summary className="w-full flex items-center justify-between py-4 text-left text-charcoal font-medium tracking-wide hover:text-primary transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-primary focus-visible:rounded-sm">
                <span>{title}</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                >
                    <polyline points="6 9 12 15 18 9"/>
                </svg>
            </summary>
            <div className="pb-5 text-left text-stone-600 leading-relaxed tracking-wide space-y-4">
                {children}
            </div>
        </details>
    )
}

