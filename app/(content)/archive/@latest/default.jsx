import NewsList from '@/components/NewsList';
import { getLatestNews } from '@/libs/news'
import React from 'react'

export default async function Latest() {
    const latestNews = await getLatestNews();
    return (
        <>
            <h2>Latest News</h2>
            <NewsList news={latestNews} />
        </>
    )
}
