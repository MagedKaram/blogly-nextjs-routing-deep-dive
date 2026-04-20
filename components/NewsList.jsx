import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function NewsList({ news }) {
    return (
        <ul className="news-list">
            {news.map((post) => (
                <li key={post.slug}>
                    <Link href={`/news/${post.slug}`}>
                        <Image
                            src={`/images/news/${post.image}`}
                            alt={post.title}
                            width={200}
                            height={150}
                        />
                        <span href={`/news/${post.slug}`}>{post.title}</span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
