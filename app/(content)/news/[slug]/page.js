import { DUMMY_NEWS } from "@/dummy-news";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function NewsDetailPage({ params }) {
  const newsSlug = params.slug;
  const newsDetail = DUMMY_NEWS.find((news) => news.slug === newsSlug);
  if (!newsDetail) {
    notFound();
  }
  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${newsDetail.slug}/image`}>
          <img
            src={`/images/news/${newsDetail.image}`}
            alt={newsDetail.title}
          />
        </Link>
        <h1>{newsDetail.title}</h1>
        <time dateTime={newsDetail.date}>{newsDetail.date}</time>
      </header>
      <p>{newsDetail.content}</p>
    </article>
  );
}
