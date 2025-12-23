# Simple Blog Application

A fullstack blog platform built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Features

- User Authentication (Register/Login)
- Create, Edit, Delete Blog Posts
- Public Blog Feed
- Search Blogs by Title
- Blog Details Page

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Next.js API Routes
- Database: SQLite (via Prisma)
- Authentication: JWT

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file with:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-jwt-secret"
```

## Database Schema

- Users: id, email, name, password, createdAt
- Blogs: id, title, content, authorId, createdAt

## API Routes

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create a new blog (auth required)
- `GET /api/blogs/[id]` - Get a specific blog
- `PUT /api/blogs/[id]` - Update a blog (auth required, author only)
- `DELETE /api/blogs/[id]` - Delete a blog (auth required, author only)
- `GET /api/blogs/search?q=query` - Search blogs by title

## Pages

- `/` - Home page with blog feed and search
- `/login` - Login page
- `/register` - Register page
- `/create` - Create new blog (auth required)
- `/edit/[id]` - Edit blog (auth required, author only)
- `/blog/[id]` - Blog details page