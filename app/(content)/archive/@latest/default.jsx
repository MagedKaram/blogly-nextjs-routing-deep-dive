import NewsList from '@/components/NewsList';
import { getLatestNews } from '@/libs/news'
import React from 'react'

export default function Latest() {
    const latestNews = getLatestNews();
    return (
        <>
            <h2>Latest News</h2>
            <NewsList news={latestNews} />
        </>
    )
}
