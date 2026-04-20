"use client";
import NewsList from "@/components/NewsList";
import { DUMMY_NEWS } from "@/dummy-news";
import { useEffect, useState } from "react";

export default function NewsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const [news, setNews] = useState([]);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      const response = await fetch("http://localhost:8070/news");

      if (!response.ok) {
        setError("Failed to fetch news");
        setLoading(false);
      }
      const newsData = await response.json();
      setLoading(false);
      setNews(newsData);
    }

    fetchNews();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  let newsContent;

  if (!news) {
    newsContent = <p>No news available.</p>;
  } else {
    newsContent = <NewsList news={news} />;
  }

  return (
    <>
      <h1>News Page</h1>
      {newsContent}
    </>
  );
}
