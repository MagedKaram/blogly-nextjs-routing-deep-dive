"use client";
import { DUMMY_NEWS } from "@/dummy-news";
import { notFound, useRouter } from "next/navigation";
import React from "react";

export default function InterceptedNewsDetailsImage({ params }) {
  const router = useRouter();
  const newsSlug = params.slug;
  const newsDetail = DUMMY_NEWS.find((news) => news.slug === newsSlug);

  if (!newsDetail) {
    notFound();
  }

  return (
    <>
      <div className="modal-backdrop" onClick={router.back} />
      <dialog className="modal" open>
        <div className="full-screen-image">
          <img
            src={`/images/news/${newsDetail.image}`}
            alt={newsDetail.title}
            width={"100%"}
          />
        </div>
      </dialog>
    </>
  );
}
