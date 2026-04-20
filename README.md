# 📰 Blogly - Next.js Routing & Data Fetching Deep Dive

> **Educational Project** | Master advanced routing patterns and data fetching strategies in Next.js 14

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black?logo=nextjs)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Express](https://img.shields.io/badge/Express.js-Backend-yellow?logo=express)
![SQLite](https://img.shields.io/badge/SQLite-Database-blue?logo=sqlite)

**[✅ Project Complete](#-project-completion)** | [🚀 Quick Start](#-quick-start) | [📚 Learning Guide](#-key-concepts-explained)

</div>

---

## 🎯 About This Project

**Blogly** is a comprehensive, production-ready blog platform built to demonstrate professional-grade implementation of:

- ✅ **Advanced App Router** - Dynamic routes, nested layouts, route groups
- ✅ **Parallel Routes** - Multiple independent page segments with `@slot` notation
- ✅ **Server Components** - Async data fetching at the component level
- ✅ **Error Handling** - Custom error boundaries and 404 pages
- ✅ **Loading States** - Suspense boundaries with fallback UI
- ✅ **Full-Stack Integration** - Frontend + Backend with real database
- ✅ **Database Queries** - SQLite with filtering and sorting
- ✅ **Intercepting Routes** - Modal overlays with route interception

Perfect for developers learning Next.js 14's App Router in depth!

---

## ✨ Key Features

### 🔀 Advanced Routing

- **Dynamic Routes**: `/news/[slug]` - Individual article pages
- **Route Groups**: `(content)` and `(marketing)` - Logical organization without URL changes
- **Parallel Routes**: `@archive` and `@latest` - Independent content segments
- **Catch-all Routes**: `[[...filter]]` - Dynamic archive filtering by year/month
- **Intercepting Routes**: `(.)image` - Modal image viewing without page navigation

### 📊 Data Management

- Server-side data fetching with async components
- SQLite database integration with better-sqlite3
- Dynamic filtering by year and month
- News article retrieval from database
- Proper error handling for missing articles

### 🎨 User Experience

- Loading states with custom `loading.jsx` files
- Error boundaries with `error.jsx`
- 404 pages with `not-found.jsx`
- Responsive navigation with `ActiveLink` component
- Modal overlays for image viewing

### 🔧 Production Ready

- CORS-enabled Express backend
- Data seeding for testing
- Proper error messages and edge cases
- Client/Server separation of concerns
- Git initialized with proper .gitignore

---

## 📁 Project Structure

```
blogly-nextjs-routing-deep-dive/
│
├── 📂 app/                           # Next.js App Router
│   ├── 📂 (content)/                # Content route group
│   │   ├── layout.js                # Content layout
│   │   ├── 📂 news/
│   │   │   ├── page.js              # News list (server component)
│   │   │   ├── loading.jsx          # Loading state UI
│   │   │   ├── error.jsx            # Error boundary
│   │   │   ├── 📂 [slug]/           # Dynamic article route
│   │   │   │   ├── page.js          # Article detail page
│   │   │   │   ├── layout.js        # Article layout
│   │   │   │   ├── not-found.js     # Custom 404
│   │   │   │   ├── 📂 @modal/       # Parallel route (modals)
│   │   │   │   │   ├── default.js
│   │   │   │   │   └── 📂 (.)image/ # Intercepting route
│   │   │   │   │       └── page.js  # Modal image page
│   │   │   │   └── 📂 image/        # Standalone image route
│   │   │   │       └── page.js
│   │   │   └── 📂 archive/          # Archive section
│   │   │       ├── layout.jsx
│   │   │       ├── 📂 @archive/     # Parallel route
│   │   │       │   └── [[...filter]]/
│   │   │       │       ├── page.jsx # Filtered news
│   │   │       │       └── error.jsx
│   │   │       └── 📂 @latest/      # Parallel route
│   │   │           └── default.jsx  # Latest news
│   │   └── not-found.jsx            # 404 for content
│   ├── 📂 (marketing)/              # Marketing route group
│   │   ├── layout.js                # Marketing layout
│   │   └── page.js                  # Home page
│   ├── globals.css                  # Global styles
│   └── icon.jpg                     # Favicon
│
├── 📂 backend/                       # Express backend
│   ├── app.js                       # API server + database init
│   └── package.json
│
├── 📂 components/                    # React components
│   ├── MainHeader.jsx               # Navigation header
│   ├── ActiveLink.jsx               # Active link wrapper
│   ├── NewsList.jsx                 # News list renderer
│   └── BackDrop.jsx                 # Modal backdrop with router
│
├── 📂 libs/                         # Utility functions
│   └── news.js                      # Database queries
│
├── 📂 public/                       # Static assets
│   └── 📂 images/news/
│
├── .gitignore                       # Git ignore rules
├── package.json                     # Frontend dependencies
├── next.config.mjs                  # Next.js config
├── jsconfig.json                    # Path aliases
├── README.md                        # This file
└── dummy-news.js                    # Sample data

```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Frontend Setup

```bash
cd blogly-nextjs-routing-deep-dive
npm install
npm run dev
```

**Frontend:** http://localhost:3000

### Backend Setup

```bash
cd backend
npm install
node app.js
```

**Backend API:** http://localhost:8070

⚠️ Both servers must run together for full functionality.

---

## 📚 Key Concepts Explained

### 1. **Route Groups** `(folderName)`

Organizes routes without affecting URL:

```
app/(content)/news/page.js     → URL: /news
app/(marketing)/page.js        → URL: /
```

The parentheses are stripped from the URL!

### 2. **Dynamic Routes** `[param]`

Captures URL segments as parameters:

```
[slug]/page.js                 → /news/my-article-slug
[[...filter]]/page.js          → /archive or /archive/2024 or /archive/2024/5
```

### 3. **Parallel Routes** `@slot`

Renders multiple independent page segments:

```
@archive/page.jsx  + @latest/default.jsx = Single layout
```

Both segments can render independently without route changes.

### 4. **Intercepting Routes** `(.)`

Intercepts navigation to show modal UI:

```
(.)image/page.js → Shows in modal when clicked from /news/[slug]
/image/page.js   → Shows full page when accessed directly
```

### 5. **Server Components** (async)

Fetch data server-side before rendering:

```javascript
export default async function NewsPage() {
  const news = await getAllNews(); // Runs on server
  return <NewsList news={news} />;
}
```

### 6. **Suspense Boundaries**

Shows fallback UI while async data loads:

```javascript
<Suspense fallback={<p>Loading...</p>}>
  <HeaderLoader year={year} month={month} />
</Suspense>
```

---

## 📖 Available Routes

| Route                     | Purpose                   |
| ------------------------- | ------------------------- |
| `/`                       | Home page (Marketing)     |
| `/news`                   | All news articles         |
| `/news/[slug]`            | Individual article detail |
| `/news/[slug]/image`      | Article image (full page) |
| `/news/[slug]/image`      | Article image (modal)     |
| `/archive`                | All archived news         |
| `/archive/[year]`         | News filtered by year     |
| `/archive/[year]/[month]` | News by year & month      |

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────┐
│          Browser Request (User Navigation)      │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│      Next.js App Router (Request Handler)       │
│  - Route matching                               │
│  - Layout nesting                               │
│  - Parallel slots resolution                    │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│    Server Component Execution (Page)            │
│  - Async/await data fetching                    │
│  - Database queries                             │
│  - Error handling                               │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│       API Request (fetch to Backend)            │
│  http://localhost:8070/news                     │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│    Express.js Backend Server                    │
│  - Route handling                               │
│  - CORS middleware                              │
│  - Request processing                           │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│      SQLite Database (data.db)                  │
│  - Query execution                              │
│  - Data retrieval                               │
│  - Table: news (id, slug, title, etc.)          │
└────────────────────┬────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │   JSON Response       │
         └───────────┬───────────┘
                     │
┌────────────────────▼────────────────────────────┐
│   Server Component Receives Data                │
│  - Data processing                              │
│  - Component rendering                          │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│      HTML to Browser (Streaming)                │
│  - React Server Components rendered             │
│  - Suspense boundaries resolved                 │
│  - Hydration ready                              │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│        Browser Renders Page                     │
│  - Displays content                             │
│  - Interactive features ready                   │
│  - User interacts with page                     │
└─────────────────────────────────────────────────┘
```

---

## 💡 Code Examples

### Server-Side Data Fetching

```javascript
// app/(content)/news/page.js
import { getAllNews } from "@/libs/news";
import NewsList from "@/components/NewsList";

export default async function NewsPage() {
  const news = await getAllNews();

  return (
    <section>
      <h1>News</h1>
      <NewsList news={news} />
    </section>
  );
}
```

### Database Query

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

### Dynamic Routes with Parameters

```javascript
// app/(content)/news/[slug]/page.js
export default async function ArticlePage({ params }) {
  const { slug } = params;

  const article = DUMMY_NEWS.find((n) => n.slug === slug);

  if (!article) notFound();

  return <article>{/* render article */}</article>;
}
```

### Parallel Routes with Suspense

```javascript
// app/(content)/archive/layout.jsx
export default function ArchiveLayout({ children, archive, latest }) {
  return (
    <div>
      <Suspense fallback={<p>Loading filters...</p>}>{archive}</Suspense>
      <Suspense fallback={<p>Loading latest...</p>}>{latest}</Suspense>
    </div>
  );
}
```

---

## 🎓 Learning Outcomes

By studying this project, you'll understand:

1. **App Router Fundamentals** - Routes, layouts, nested structures
2. **Advanced Routing** - Groups, dynamic, parallel, and intercepting routes
3. **Server Components** - When to use, data fetching patterns, benefits
4. **Error Handling** - Error boundaries, 404 pages, try/catch patterns
5. **Loading States** - Suspense boundaries, fallback UI, skeleton screens
6. **Database Integration** - Connecting to backend, query patterns
7. **Component Architecture** - Server vs Client, prop passing, reusability
8. **Real-World Patterns** - How professionals structure Next.js apps

---

## 🛠️ Tech Stack

| Layer               | Technology      | Purpose                         |
| ------------------- | --------------- | ------------------------------- |
| **Frontend**        | Next.js 14      | React framework with App Router |
| **UI**              | React 18        | Component library               |
| **Styling**         | CSS             | Global styles                   |
| **Backend**         | Express.js      | REST API server                 |
| **Database**        | SQLite          | Lightweight relational DB       |
| **Database Driver** | better-sqlite3  | Synchronous SQLite adapter      |
| **CORS**            | cors middleware | Cross-origin requests           |

---

## 📝 API Endpoints

### GET `/news`

Returns all news articles

```json
[
  {
    "id": 1,
    "slug": "will-ai-replace-humans",
    "title": "Will AI Replace Humans?",
    "image": "ai-robot.jpg",
    "date": "2021-07-01",
    "content": "Since late 2022..."
  },
  ...
]
```

### Database Schema

```sql
CREATE TABLE news (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE,
  title TEXT,
  content TEXT,
  date TEXT,
  image TEXT
)
```

---

## ✅ Project Completion Status

This project is **fully feature-complete** with:

- ✅ Complete frontend with all routes implemented
- ✅ Backend API server running and serving data
- ✅ SQLite database integration working
- ✅ Error handling for edge cases (invalid routes, missing articles)
- ✅ Loading states with Suspense boundaries
- ✅ Parallel routes for independent segments
- ✅ Dynamic filtering by year and month
- ✅ Comprehensive documentation
- ✅ Git repository initialized and initial commit made
- ✅ .gitignore configured (ignores node_modules, .next, etc.)
- ✅ Ready for GitHub deployment

---

## 🐛 Troubleshooting

**Frontend won't connect to backend?**

- Ensure backend is running on `http://localhost:8070`
- Check CORS is enabled in `backend/app.js`
- Verify network requests in browser DevTools

**"no such table: news" error?**

- Backend creates table and seeds data on first run
- Check `data.db` is created in backend directory
- Verify database file path in `libs/news.js` matches

**Route not found (404)?**

- Check folder structure matches route definition
- Verify file names (case-sensitive on Linux/Mac)
- Review `not-found.jsx` for custom 404 pages

**Suspense not showing fallback?**

- Ensure component is async and actually awaits data
- Check fallback prop is not empty
- Verify server component isn't pre-cached

---

## 📚 Further Learning Resources

1. **Next.js Official Docs**
   - [App Router](https://nextjs.org/docs/app)
   - [Parallel Routes](https://nextjs.org/docs/app/building-your-application/routing/parallel-routes)
   - [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
   - [Dynamic Routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)

2. **Concepts to Explore**
   - Incremental Static Regeneration (ISR)
   - Server Actions for mutations
   - Caching strategies
   - Middleware for request handling

3. **Related Projects**
   - Build a blog with comments (extend this)
   - Add user authentication (extend this)
   - Add search functionality
   - Implement pagination

---

## 📄 License

MIT License - Free for educational and personal use. Use this project to learn and build upon it!

---

## 🎉 Summary

**Blogly** is a complete, production-ready educational project that demonstrates:

- How to structure complex Next.js applications
- Advanced routing patterns in the App Router
- Real data fetching from a backend service
- Proper error handling and loading states
- Best practices for modern React development

Perfect for interviews, portfolio, or deep learning about Next.js 14!

---

**Happy Learning!** 🚀

For questions, improvements, or suggestions, feel free to contribute or open an issue.

**Start your Next.js journey with Blogly!**
