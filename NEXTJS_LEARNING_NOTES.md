# 📚 Next.js Learning Journey - Complete Notes

> شامل لكل اللي تعلمته في Next.js 14 من خلال مشروع Blogly

---

## 🎯 جدول المحتويات

1. [المقدمة](#المقدمة)
2. [App Router الأساسيات](#app-router-الأساسيات)
3. [الـ Routing المتقدم](#الـ-routing-المتقدم)
4. [Server Components](#server-components)
5. [Data Fetching](#data-fetching)
6. [Error Handling](#error-handling)
7. [Loading States](#loading-states)
8. [API Integration](#api-integration)
9. [Best Practices](#best-practices)
10. [Tips & Tricks](#tips--tricks)

---

## المقدمة

**Next.js 14** هو framework بني على React يوفر:

- ✅ Routing قوي ومرن
- ✅ Server-side rendering (SSR)
- ✅ Static generation (SSG)
- ✅ API routes
- ✅ Optimized performance

**الفرق بين Pages Router و App Router:**

```
Pages Router (القديم):      App Router (الحديث):
/pages/news.js        →     /app/(content)/news/page.js
/pages/api/news.js    →     /app/api/news/route.js
```

في مشروعنا استخدمنا **App Router** (الحديث والأفضل).

---

## App Router الأساسيات

### 📂 بنية المشروع

```
app/
├── layout.js           # Root layout (HTML, body, etc)
├── page.js             # الصفحة الرئيسية /
├── (group)/            # Route group (ما بتظهر في URL)
│   ├── layout.js
│   └── page.js
└── news/
    ├── page.js         # /news
    ├── layout.js       # Layout للـ /news و subpages
    ├── loading.jsx     # Loading UI أثناء التحميل
    ├── error.jsx       # Error boundary
    ├── not-found.jsx   # 404 page
    └── [slug]/
        └── page.js     # Dynamic: /news/my-article
```

### 🔑 الملفات الخاصة

| الملف           | الغرض                              |
| --------------- | ---------------------------------- |
| `layout.js`     | يلف الصفحات اللي جنبها وتحتها      |
| `page.js`       | الصفحة الرئيسية للمجلد             |
| `loading.jsx`   | UI أثناء تحميل البيانات (Suspense) |
| `error.jsx`     | Boundary للأخطاء                   |
| `not-found.jsx` | صفحة 404 مخصصة                     |
| `route.js`      | API endpoint (POST, GET, etc)      |

### ✅ مثال: إنشاء صفحة بسيطة

```javascript
// app/news/page.js
export default function NewsPage() {
  return <h1>News</h1>;
}
// URL: /news
```

```javascript
// app/news/[slug]/page.js
export default function ArticlePage({ params }) {
  const { slug } = params;
  return <h1>Article: {slug}</h1>;
}
// URL: /news/my-article
// params.slug = "my-article"
```

---

## الـ Routing المتقدم

### 1️⃣ Route Groups `(folderName)`

**الغرض:** تنظيم الملفات دون تغيير الـ URL

```
app/
├── (marketing)/
│   ├── layout.js         # Layout خاص بـ marketing
│   └── page.js           # URL: /
├── (content)/
│   ├── layout.js         # Layout خاص بـ content
│   └── news/
│       └── page.js       # URL: /news
```

**فائدة:**

- Layouts مختلفة لأجزاء مختلفة
- تنظيم logical للملفات
- ما بتأثر على الـ URL

**مثال من مشروعنا:**

```
(marketing) → Home page مع header بسيط
(content)  → News pages مع header معقد
```

### 2️⃣ Dynamic Routes `[param]`

**فاكرة:** `[` و `]` = متغير ديناميكي

```javascript
// app/news/[slug]/page.js
export default function ArticlePage({ params }) {
  return <h1>{params.slug}</h1>;
}

// URLs:
// /news/ai-robots        → params.slug = "ai-robots"
// /news/hiking-tips      → params.slug = "hiking-tips"
```

**Multiple Parameters:**

```javascript
// app/news/[year]/[month]/page.js
export default function MonthlyNews({ params }) {
  const { year, month } = params;
  return (
    <h1>
      {year}/{month}
    </h1>
  );
}

// URL: /news/2024/5 → params.year = "2024", params.month = "5"
```

### 3️⃣ Catch-all Routes `[[...param]]`

**الغرض:** التقط جميع الـ segments المتبقية (optional)

```javascript
// app/archive/[[...filter]]/page.js
export default function ArchivePage({ params }) {
  const filters = params.filter; // Array
  return <h1>{filters?.length ? filters.join("/") : "All"}</h1>;
}

// URLs:
// /archive              → filter = undefined
// /archive/2024         → filter = ["2024"]
// /archive/2024/5       → filter = ["2024", "5"]
```

**في مشروعنا:**

```javascript
const filter = params?.filter;
const selectedYear = filter?.[0];
const selectedMonth = filter?.[1];
```

### 4️⃣ Parallel Routes `@slotName`

**الغرض:** عرض عدة صفحات بنفس المستوى (مستقلة عن بعضها)

```
app/
├── archive/
│   ├── layout.jsx          # Parent layout
│   ├── @archive/           # Slot 1
│   │   └── [[...filter]]/
│   │       └── page.jsx
│   └── @latest/            # Slot 2
│       └── default.jsx
```

**الـ layout:**

```javascript
// app/archive/layout.jsx
export default function ArchiveLayout({ children, archive, latest }) {
  return (
    <div>
      <h1>Archive</h1>
      {archive} {/* من @archive */}
      {latest} {/* من @latest */}
    </div>
  );
}
```

**الفائدة:**

- كل slot له routing مستقل
- ما بتؤثر على بعضها
- يمكن عرضها في نفس الصفحة

### 5️⃣ Intercepting Routes `(..)`

**الغرض:** التقط navigation وأعرضه بشكل مختلف (مثلاً في modal)

```
app/news/[slug]/
├── @modal/
│   ├── (.)image/           # Intercept: /image
│   │   └── page.js         # في modal
│   └── default.js
└── image/
    └── page.js             # أو في صفحة منفصلة
```

**كيفية الاستخدام:**

```javascript
// Link من /news/[slug]
<Link href="/image">View in Modal</Link>
// → يظهر في (.)image (modal)

// Link المباشر
<a href="/news/ai-robots/image">View Image</a>
// → يظهر في image/page.js (صفحة منفصلة)
```

---

## Server Components

### 📌 ما هي Server Components؟

مكونات تعمل على السيرفر وليس في المتصفح:

```javascript
// ✅ Server Component (افتراضي)
export default async function NewsPage() {
  const news = await getAllNews(); // Runs on server!
  return <NewsList news={news} />;
}
```

### ✅ الفوائد:

| الفائدة           | الشرح                                      |
| ----------------- | ------------------------------------------ |
| 🔒 **آمن**        | Database credentials آمنة، ما توصل للمتصفح |
| ⚡ **أسرع**       | No JavaScript shipped to browser           |
| 📦 **أصغر**       | Bundle size أقل                            |
| 🗂️ **Direct DB**  | Fetch من database مباشرة                   |
| 🔄 **Fresh Data** | البيانات دائماً fresh من السيرفر           |

### ⚠️ القيود:

```javascript
// ❌ لا يمكن في Server Components:
- useState, useEffect, useContext  ❌
- Event listeners (onClick, etc)   ❌
- Hooks عموماً                    ❌

// ✅ يمكن في Server Components:
- Async/await                      ✅
- Database access                  ✅
- API calls                        ✅
- Read environment variables       ✅
```

### 🔄 Server vs Client Components

```javascript
// 🔴 Server Component (بدون "use client")
export default async function DataFetcher() {
  const data = await fetch('...');
  return <div>{data}</div>;
}

// 🟢 Client Component (مع "use client")
"use client";
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### 📋 في مشروعنا:

**Server Component:**

```javascript
// app/(content)/news/page.js
import { getAllNews } from "@/libs/news";

export default async function NewsPage() {
  const news = await getAllNews(); // Async, Server-only
  return <NewsList news={news} />;
}
```

**Client Component:**

```javascript
// components/BackDrop.jsx
"use client";
import { useRouter } from "next/navigation";

export default function BackDrop() {
  const router = useRouter();
  return <div onClick={router.back} />;
}
```

---

## Data Fetching

### 🎯 الطرق المختلفة:

### 1. Server Component (الأفضل)

```javascript
// ✅ مباشر في الـ component
export default async function NewsPage() {
  const response = await fetch("http://localhost:8070/news");
  const news = await response.json();

  return <NewsList news={news} />;
}
```

**الفوائد:**

- البيانات تحضر على السيرفر
- Secure (ما توصل بيانات APIs credentials للمتصفح)
- أسرع loading

### 2. API Route (Next.js)

```javascript
// app/api/news/route.js
export async function GET(request) {
  const res = await fetch("http://localhost:8070/news");
  const news = await res.json();
  return Response.json(news);
}

// From client:
fetch("/api/news").then((r) => r.json());
```

### 3. Client-side Fetch (مع useEffect)

```javascript
// ❌ قديم الطريقة (لكن لازم تفهمها)
"use client";
import { useEffect, useState } from "react";

export default function NewsList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((data) => setNews(data))
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {news.map((n) => (
        <li key={n.id}>{n.title}</li>
      ))}
    </ul>
  );
}
```

### 📊 Database Query (في مشروعنا):

```javascript
// libs/news.js
import sql from "better-sqlite3";

const db = new sql("data.db");

export function getAllNews() {
  return db.prepare("SELECT * FROM news").all();
}

export function getNewsForYear(year) {
  return db
    .prepare("SELECT * FROM news WHERE strftime('%Y', date) = ?")
    .all(year);
}
```

### 🔄 API Request من Backend:

```javascript
// app/(content)/news/page.js
export default async function NewsPage() {
  try {
    const response = await fetch("http://localhost:8070/news", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const news = await response.json();
    return <NewsList news={news} />;
  } catch (error) {
    return <p>Error: {error.message}</p>;
  }
}
```

---

## Error Handling

### 🔴 أنواع الأخطاء:

### 1. `error.jsx` - Error Boundary

```javascript
// app/(content)/news/error.jsx
"use client"; // ⚠️ Must be Client Component

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

**كيفية يعمل:**

- أي error في `/news` يتعلق بـ `error.jsx`
- يمكن استعادة البيانات بـ `reset()`
- الـ error تصعد للـ parent error boundary

### 2. `not-found.jsx` - 404 Pages

```javascript
// app/(content)/news/[slug]/not-found.js
export default function NotFound() {
  return (
    <div>
      <h2>Article Not Found</h2>
      <p>Sorry, we couldn't find that article.</p>
    </div>
  );
}

// In page.js:
import { notFound } from 'next/navigation';

export default function ArticlePage({ params }) {
  const article = ARTICLES.find(a => a.slug === params.slug);

  if (!article) {
    notFound(); // Shows not-found.jsx
  }

  return <article>{article.content}</article>;
}
```

### 3. Try/Catch في Server Components

```javascript
export default async function NewsPage() {
  try {
    const response = await fetch("http://localhost:8070/news");

    if (!response.ok) {
      throw new Error("API Error");
    }

    const news = await response.json();
    return <NewsList news={news} />;
  } catch (error) {
    return (
      <div>
        <h2>Error Loading News</h2>
        <p>{error.message}</p>
      </div>
    );
  }
}
```

### 4. في مشروعنا:

```javascript
// BackDrop.jsx - Fix شملته
"use client";
import { useRouter } from "next/navigation"; // ✅ Fixed

export default function BackDrop() {
  const router = useRouter(); // ✅ Inside component
  return <div className="modal-backdrop" onClick={router.back} />;
}
```

---

## Loading States

### ⏳ Suspense Boundaries

```javascript
// import Suspense
import { Suspense } from "react";

export default function NewsPage() {
  return (
    <div>
      <h1>News</h1>
      <Suspense fallback={<p>Loading news...</p>}>
        <NewsList />
      </Suspense>
    </div>
  );
}

// Async component
async function NewsList() {
  const news = await getAllNews(); // Takes time
  return (
    <ul>
      {news.map((n) => (
        <li>{n.title}</li>
      ))}
    </ul>
  );
}
```

### 📄 `loading.jsx` File

```javascript
// app/news/loading.jsx
export default function NewsLoading() {
  return <p>Loading...</p>;
}

// Auto wraps:
// <Suspense fallback={<NewsLoading />}>
//   <NewsPage />
// </Suspense>
```

### 🎨 Better Loading UI (Skeleton)

```javascript
// app/news/loading.jsx
export default function NewsLoading() {
  return (
    <div>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" />
    </div>
  );
}

// CSS:
// .skeleton {
//   background: linear-gradient(...);
//   animation: shimmer 2s infinite;
// }
```

### في مشروعنا:

```javascript
// app/(content)/news/page.js
export default async function NewsPage() {
  const news = await getAllNews();
  return <NewsList news={news} />;
}

// With Suspense:
<Suspense fallback={<p>Loading filters...</p>}>
  <HeaderLoader year={year} month={month} />
</Suspense>;
```

---

## API Integration

### 🔗 Backend Connection

**Backend (Express + SQLite):**

```javascript
// backend/app.js
import express from "express";
import Database from "better-sqlite3";
import cors from "cors";

const db = new Database("data.db");
const app = express();

app.use(cors());

app.get("/news", (req, res) => {
  const news = db.prepare("SELECT * FROM news").all();
  res.json(news);
});

app.listen(8070);
```

**Frontend (Next.js):**

```javascript
// libs/news.js
export function getAllNews() {
  const response = await fetch("http://localhost:8070/news");
  const data = await response.json();
  return data;
}
```

### 🌍 CORS

```javascript
// ✅ في backend نفعّل CORS
app.use(cors());

// أو محدود:
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
```

### 📤 POST Request

```javascript
// API
app.post("/news", (req, res) => {
  const { title, content } = req.body;
  const insert = db.prepare("INSERT INTO news (title, content) VALUES (?, ?)");
  insert.run(title, content);
  res.json({ success: true });
});

// Frontend
async function addNews(title, content) {
  const response = await fetch("http://localhost:8070/news", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  return response.json();
}
```

---

## Best Practices

### ✅ DO's

```javascript
// ✅ استخدم Server Components بـ default
export default async function Page() {
  const data = await fetch("...");
  return <Component data={data} />;
}

// ✅ استخدم layouts للمحتوى المشترك
// app/layout.js → بتلف كل الصفحات

// ✅ فصل الـ async logic
async function fetchData() {
  // ...
}

// ✅ استخدم Suspense للـ async components
<Suspense fallback={<Loading />}>
  <AsyncComponent />
</Suspense>;

// ✅ Handle errors بـ error.jsx و try/catch
try {
  // fetch
} catch (e) {
  // handle
}

// ✅ استخدم route groups للـ organization
app / marketing / page.js;
app / content / news / page.js;
```

### ❌ DON'Ts

```javascript
// ❌ لا تستخدم hooks في Server Components
export default async function Page() {
  const [state, setState] = useState(); // ❌ ERROR
}

// ❌ لا تضع hooks call خارج function
const router = useRouter(); // ❌ ERROR
export default function Page() {
  return <div />;
}

// ❌ لا تمرر async functions كـ props
export default function Page() {
  return <Child onFetch={async () => {}} />; // ❌
}

// ❌ لا تنسى notFound() في dynamic routes
export default function Page({ params }) {
  if (!found) return <div>Not found</div>; // ❌
  // ✅ استخدم notFound() بدل
}

// ❌ لا تنسى "use client" للـ interactive components
export default function Counter() {
  const [count, setCount] = useState(0); // ❌ No "use client"
}
```

---

## Tips & Tricks

### 💡 Tip 1: Nested Layouts بـ Inheritance

```
app/
├── layout.js          (HTML, Body)
└── news/
    ├── layout.js      (News header + sidebar)
    ├── page.js        (All news)
    └── [slug]/
        ├── layout.js  (Article layout)
        └── page.js    (Article content)

// Rendering:
// Root Layout → News Layout → Article Layout → Article Page
```

### 💡 Tip 2: Private Folders `_folderName`

```
app/
├── components/    (من الخارج ممكن يستخدم)
├── _components/   (خاص بالـ app، ما ينشأ route)
└── lib/          (utilities)
```

### 💡 Tip 3: Route Segments Config

```javascript
// app/layout.js
export const metadata = {
  title: "Blogly",
  description: "News blog",
};

export const revalidate = 60; // ISR: revalidate every 60s
```

### 💡 Tip 4: Environment Variables

```
.env.local (private - سيرفر بس)
.env.production (ملفات مختلفة للـ prod)
NEXT_PUBLIC_* (عام للمتصفح والسيرفر)
```

```javascript
// يمكن في Server Components بس:
const API_URL = process.env.API_URL; // private ✅

// يمكن في كل مكان:
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
```

### 💡 Tip 5: ISR - Incremental Static Regeneration

```javascript
export const revalidate = 10; // Revalidate every 10 seconds

export default function Page() {
  return <div>This page regenerates every 10s</div>;
}
```

### 💡 Tip 6: generateStaticParams للـ Dynamic Routes

```javascript
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default function PostPage({ params }) {
  return <div>{params.slug}</div>;
}
```

---

## 📊 Routing Cheat Sheet

| Pattern      | Example               | URL                |
| ------------ | --------------------- | ------------------ |
| Static       | `page.js`             | `/`                |
| Dynamic      | `[id]/page.js`        | `/123`             |
| Catch-all    | `[[...slug]]/page.js` | `/a/b/c`           |
| Route Group  | `(auth)/page.js`      | `/`                |
| Parallel     | `@slot/page.js`       | (in parent layout) |
| Intercepting | `(..)/page.js`        | Intercepts above   |

---

## 🎓 ملخص سريع

**تعلمت:**

1. ✅ App Router structure والملفات الخاصة
2. ✅ Dynamic, Catch-all, و Parallel Routes
3. ✅ Server vs Client Components
4. ✅ Data Fetching من Backend
5. ✅ Error Handling مع boundaries
6. ✅ Loading States مع Suspense
7. ✅ API Integration مع Express
8. ✅ Database queries مع SQLite
9. ✅ Route Groups للـ Organization
10. ✅ Intercepting Routes للـ Modals

---

## 📚 الخطوات التالية

### للتقدم أكثر:

1. **Server Actions** - mutations بدون API routes
2. **Middleware** - intercept requests
3. **Authentication** - NextAuth.js
4. **Database ORM** - Prisma
5. **Caching** - Advanced revalidation
6. **Performance** - Image optimization
7. **Deployment** - Vercel / Railway

### للممارسة:

```bash
# جرب مشروع جديد
npx create-next-app@latest my-app

# استخدم كل اللي تعلمته
# - Dynamic routes
# - Parallel routes
# - Server components
# - Error handling
```

---

## 🚀 Resources

- **Official Docs:** https://nextjs.org/docs
- **App Router Guide:** https://nextjs.org/docs/app
- **Vercel Blog:** https://vercel.com/blog

---

**Great job learning Next.js! 🎉**

الآن انت ready لـ advanced concepts و projects أكبر!

---

**Last Updated:** April 20, 2026
**Project:** Blogly - Next.js Routing & Data Fetching Deep Dive
