import NewsList from '@/components/NewsList';
import { getAvailableNewsMonths, getAvailableNewsYears, getNewsForYear, getNewsForYearAndMonth } from '@/libs/news'
import Link from 'next/link'
import React, { Suspense } from 'react'


async function HeaderLoader({ year, month }) {

    const availableYears = await getAvailableNewsYears();
    let Links = availableYears


    if (year && !month) {

        Links = await getAvailableNewsMonths(year)
    }

    if (year && month) {
        Links = []
    }
    const availableMonths = year ? await getAvailableNewsMonths(year) : [];

    if (year && !availableYears.includes(year) || (month && !availableMonths.includes(month))) {

        throw new Error('Invalid filter')
    }
    return (
        <ul>
            {Links.map((link) => {
                let linkHref = year ? `/archive/${year}/${link}` : `/archive/${link}`
                return <>
                    <li key={link} >
                        <Link href={linkHref}>{link}</Link>
                    </li>
                </>
            })}
        </ul >)

}

async function FilteredNews({ year, month }) {
    let news;
    if (year && !month) {

        news = await getNewsForYear(year)
    } else if (year && month) {
        news = await getNewsForYearAndMonth(year, month)
    }
    let newsContent = <p>no news found for selected Year</p>

    if (news && news.length > 0) {
        newsContent = <NewsList news={news} />
    }
    return newsContent;
}


export default async function page({ params }) {
    const filter = params?.filter

    const selectedYear = filter?.[0]
    const selectedMonth = filter?.[1]










    return (
        <header id="archive-header">
            <Suspense fallback={<p>Loading filters...</p>} >
                <HeaderLoader year={selectedYear} month={selectedMonth} />
            </Suspense>
            <Suspense fallback={<p>Loading news...</p>} >
                <FilteredNews year={selectedYear} month={selectedMonth} />
            </Suspense>
        </header >
    )
}
