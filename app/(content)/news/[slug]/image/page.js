import { getNewsItem } from "@/libs/news";
import { notFound } from "next/navigation";
import React from "react";

export default async function NewsDetailsImage({ params }) {
  const newsSlug = params.slug;
  const newsDetail = await getNewsItem(newsSlug);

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
