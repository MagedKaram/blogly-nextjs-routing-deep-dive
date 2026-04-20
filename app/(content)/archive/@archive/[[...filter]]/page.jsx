import NewsList from '@/components/NewsList';
import { getAvailableNewsMonths, getAvailableNewsYears, getNewsForYear, getNewsForYearAndMonth } from '@/libs/news'
import Link from 'next/link'
import React from 'react'




export default function page({ params }) {
    const filter = params?.filter

    const selectedYear = filter?.[0]
    const selectedMonth = filter?.[1]

    let news;
    let Links = getAvailableNewsYears()


    if (selectedYear && !selectedMonth) {

        news = getNewsForYear(selectedYear)
        Links = getAvailableNewsMonths(selectedYear)
    }

    if (selectedYear && selectedMonth) {
        news = getNewsForYearAndMonth(selectedYear, selectedMonth)
        Links = []
    }


    let newsContent = <p>no news found for selected Year</p>

    if (news && news.length > 0) {
        newsContent = <NewsList news={news} />
    }


    if (selectedYear && !getAvailableNewsYears().includes(+selectedYear) || (selectedMonth && !getAvailableNewsMonths(selectedYear).includes(+selectedMonth))) {

        throw new Error('Invalid filter')
    }




    return (
        <header id="archive-header">
            <ul>
                {Links.map((link) => {
                    let linkHref = selectedYear ? `/archive/${selectedYear}/${link}` : `/archive/${link}`
                    return <>
                        <li key={link} >
                            <Link href={linkHref}>{link}</Link>
                        </li>
                    </>
                })}
            </ul >
            {newsContent}
        </header >
    )
}
