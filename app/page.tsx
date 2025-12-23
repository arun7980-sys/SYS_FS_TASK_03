'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'

interface Blog {
  id: string
  title: string
  content: string
  createdAt: string
  author: {
    id: string
    name: string
    email: string
  }
}

export default function Home() {
  const { user } = useAuth()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([])

  useEffect(() => {
    fetchBlogs()
  }, [])

  useEffect(() => {
    if (searchQuery) {
      fetch(`/api/blogs/search?q=${encodeURIComponent(searchQuery)}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setFilteredBlogs(data)
          } else {
            setFilteredBlogs([])
          }
        })
        .catch(() => setFilteredBlogs([]))
    } else {
      setFilteredBlogs(blogs)
    }
  }, [searchQuery, blogs])

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/blogs')
      const data = await res.json()
      if (Array.isArray(data)) {
        setBlogs(data)
      } else {
        setBlogs([])
      }
    } catch {
      setBlogs([])
    }
  }

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Simple Blog Application</h1>
      
      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search blogs by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border p-2 rounded w-full max-w-md"
        />
        {user ? (
          <div>
            <span className="mr-4">Welcome, {user.name}</span>
            <Link href="/create" className="bg-blue-500 text-white px-4 py-2 rounded">Create Blog</Link>
          </div>
        ) : (
          <div>
            <Link href="/login" className="mr-4">Login</Link>
            <Link href="/register">Register</Link>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {filteredBlogs.map(blog => (
          <div key={blog.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">
              <Link href={`/blog/${blog.id}`} className="text-blue-600 hover:underline">
                {blog.title}
              </Link>
            </h2>
            <p className="text-gray-600">{blog.content.substring(0, 200)}...</p>
            <p className="text-sm text-gray-500">
              By {blog.author.name} on {new Date(blog.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}