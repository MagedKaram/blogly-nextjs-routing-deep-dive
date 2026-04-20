import { DUMMY_NEWS } from "@/dummy-news";
import { notFound } from "next/navigation";
import React from "react";

export default function NewsDetailsImage({ params }) {
  const newsSlug = params.slug;
  const newsDetail = DUMMY_NEWS.find((news) => news.slug === newsSlug);

  if (!newsDetail) {
    notFound();
  }

  return (
    <div className="full-screen-image">
      <img
        src={`/images/news/${newsDetail.image}`}
        alt={newsDetail.title}
        width="100%"
        height="100%"
      />
    </div>
  );
}
