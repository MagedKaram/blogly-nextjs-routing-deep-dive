# 📰 Blogly - Next.js Routing & Data Fetching Deep Dive

> **Educational Project** | Learn advanced routing patterns and data fetching strategies in Next.js 14

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black?logo=nextjs)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Database-green?logo=node.js)

</div>

## 🎯 About This Project

This is an **educational blog platform** designed to demonstrate professional routing patterns and data fetching techniques in Next.js 14. It showcases best practices for:

- ✅ **App Router Architecture** - Dynamic and nested routes
- ✅ **Data Fetching Patterns** - Server-side and client-side data fetching
- ✅ **Loading States** - Proper loading UI with Suspense
- ✅ **Error Handling** - Graceful error boundaries
- ✅ **Route Groups** - Organization with route groups `(content)` and `(marketing)`
- ✅ **Parallel Routes** - Using `@archive` and `@latest` slots
- ✅ **API Integration** - Backend service with Express and SQLite

## 📁 Project Structure

```
blog/
├── app/
│   ├── (content)/              # Route group for content pages
│   │   ├── layout.js
│   │   ├── news/
│   │   │   ├── page.js         # News list page
│   │   │   ├── loading.jsx     # Loading UI
│   │   │   ├── [slug]/
│   │   │   │   ├── page.js     # Individual news page
│   │   │   │   ├── @modal/     # Parallel route for modals
│   │   │   │   └── image/
│   │   │   └── archive/        # Archive pages
│   │   └── not-found.jsx       # Custom 404
│   └── (marketing)/            # Route group for marketing pages
│       ├── page.js             # Home page
│       └── layout.js
├── backend/
│   ├── app.js                  # Express server with SQLite
│   └── package.json
├── components/
│   ├── MainHeader.jsx          # Header navigation
│   ├── ActiveLink.jsx          # Active link component
│   └── NewsList.jsx            # News listing component
├── libs/
│   └── news.js                 # Database queries
├── dummy-news.js               # Sample data
└── package.json
```

## 🚀 Key Features

### 1. **Advanced Routing**

- Dynamic routes with `[slug]` parameters
- Nested layouts for shared UI
- Route groups `()` for organization without affecting URL
- Parallel routes `@slot` for independent segments

### 2. **Data Fetching**

- Server-side data fetching with async components
- Client-side data fetching with error handling
- Backend API integration with Express
- SQLite database for persistent storage

### 3. **User Experience**

- Loading states with custom `loading.jsx`
- Error pages with `error.jsx`
- Not found pages with `not-found.jsx`
- Responsive navigation with `ActiveLink` component

### 4. **Backend Service**

- Express.js API server
- SQLite database for news articles
- CORS enabled for frontend communication
- Data seeding with dummy news

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Frontend Setup

```bash
cd blog
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

### Backend Setup

```bash
cd blog/backend
npm install
node app.js
```

Backend API runs on `http://localhost:8070`

## 🔄 How It Works

### Data Flow

```
Frontend (Next.js)
  ↓
  API Request (fetch)
  ↓
Backend Server (Express)
  ↓
SQLite Database
  ↓
Response (JSON)
  ↓
Frontend renders News
```

### Example: Fetching News

```javascript
// Server Component - libs/news.js
import sql from "better-sqlite3";

const db = new sql("data.db");

export function getAllNews() {
  const news = db.prepare("SELECT * FROM news").all();
  return news;
}
```

```javascript
// Page Component - app/(content)/news/page.js
import { getAllNews } from "@/libs/news";

export default async function NewsPage() {
  const news = await getAllNews();

  return (
    <>
      <h1>News Page</h1>
      <NewsList news={news} />
    </>
  );
}
```

## 🎓 Learning Outcomes

After studying this project, you'll understand:

- **Route Organization** - How to structure complex applications with route groups
- **Rendering Patterns** - When to use server vs. client components
- **Data Fetching** - Different approaches and their trade-offs
- **Error Boundaries** - Handling errors gracefully with Next.js
- **Loading UI** - Providing feedback to users during data fetching
- **Backend Integration** - How to connect frontend to backend APIs
- **Database Operations** - Basic CRUD operations with SQLite

## 🛠️ Technologies Used

| Technology         | Purpose                         |
| ------------------ | ------------------------------- |
| **Next.js 14**     | React framework with App Router |
| **React 18**       | UI library                      |
| **Express.js**     | Backend API server              |
| **better-sqlite3** | SQL database                    |
| **CORS**           | Cross-origin resource sharing   |

## 📝 Available Routes

| Route                | Purpose                    |
| -------------------- | -------------------------- |
| `/`                  | Home page                  |
| `/news`              | List all news articles     |
| `/news/[slug]`       | Individual news article    |
| `/news/[slug]/image` | News image page            |
| `/archive`           | Archived news with filters |

## 🐛 Error Handling Examples

The project demonstrates proper error handling:

```javascript
// Client-side fetch with error handling
if (!response.ok) {
  setError("Failed to fetch news");
  return; // ✅ Stop execution to prevent further errors
}
```

```javascript
// Loading state
if (loading) {
  return <p>Loading...</p>;
}
```

## 🔧 Scripts

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Production
npm run build            # Build for production
npm start               # Start production server

# Linting
npm run lint            # Run ESLint
```

## 📚 Further Learning

To deepen your understanding:

1. Study the App Router documentation
2. Explore Suspense and error boundaries
3. Learn about incremental static regeneration (ISR)
4. Investigate Server Actions for mutations

## 📄 License

MIT License - Feel free to use this project for learning purposes.

---

**Happy Learning!** 🎉

For questions or improvements, feel free to contribute or open an issue.
