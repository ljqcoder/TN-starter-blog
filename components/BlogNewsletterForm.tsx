'use client'

import { useState } from 'react'
import siteMetadata from '@/data/siteMetadata'

interface BlogNewsletterFormProps {
  title?: string
}

export default function BlogNewsletterForm({ title = '订阅邮件通知' }: BlogNewsletterFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('订阅成功！感谢您的关注。')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || '订阅失败，请稍后重试。')
      }
    } catch (error) {
      setStatus('error')
      setMessage('网络错误，请稍后重试。')
    }
  }

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        订阅后，您将收到最新文章的通知。
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="请输入您的邮箱"
          required
          className="focus:border-primary-500 focus:ring-primary-500 min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="focus:ring-primary-500 whitespace-nowrap rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-primary-500 dark:hover:bg-primary-400"
        >
          {status === 'loading' ? '订阅中...' : '订阅'}
        </button>
      </form>
      {message && (
        <p
          className={`mt-2 text-sm ${
            status === 'success'
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  )
}
