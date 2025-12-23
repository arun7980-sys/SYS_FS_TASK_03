'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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

export default function BlogDetail({ params }: { params: { id: string } }) {
  const { user } = useAuth()
  const [blog, setBlog] = useState<Blog | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetchBlog()
  }, [params.id])

  const fetchBlog = async () => {
    const res = await fetch(`/api/blogs/${params.id}`)
    if (res.ok) {
      const data = await res.json()
      setBlog(data)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this blog?')) return
    const res = await fetch(`/api/blogs/${params.id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
    })
    if (res.ok) {
      router.push('/dashboard')
    }
  }

  if (!blog) return <div>Loading...</div>

  const canEdit = user?.id === blog.author.id

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-600 mb-4">By {blog.author.name} on {new Date(blog.createdAt).toLocaleDateString()}</p>
      <div className="prose mb-4">
        {blog.content.split('\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      {canEdit && (
        <div className="space-x-4">
          <Link href={`/edit/${blog.id}`} className="bg-yellow-500 text-white px-4 py-2 rounded">
            Edit
          </Link>
          <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">
            Delete
          </button>
        </div>
      )}
      <Link href={user ? "/dashboard" : "/"} className="block mt-4 text-blue-600">Back</Link>
    </div>
  )
}