'use client'

import { useState } from 'react'

interface PublicReviewFormProps {
  shopId: string
  productId: string
  productTitle: string
  onSuccess?: () => void
}

export function PublicReviewForm({
  shopId,
  productId,
  productTitle,
  onSuccess,
}: PublicReviewFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    rating: 5,
    title: '',
    body: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/public-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopId,
          productId,
          productTitle,
          customerName: formData.customerName,
          customerEmail: formData.customerEmail,
          rating: formData.rating,
          title: formData.title,
          body: formData.body,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit review')
      }

      setSuccess(true)
      setFormData({
        customerName: '',
        customerEmail: '',
        rating: 5,
        title: '',
        body: '',
      })

      setTimeout(() => {
        setSuccess(false)
        onSuccess?.()
      }, 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getRatingStars = (value: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <label key={i} className="cursor-pointer">
        <input
          type="radio"
          name="rating"
          value={i + 1}
          checked={formData.rating === i + 1}
          onChange={handleChange}
          className="hidden"
        />
        <span
          className={`text-3xl ${
            i < formData.rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
        >
          ★
        </span>
      </label>
    ))
  }

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-green-600 font-semibold mb-2">✓ Thank you!</div>
        <p className="text-green-700">Your review has been submitted successfully</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Write a Review</h2>
      <p className="text-gray-600 mb-6">Share your thoughts about {productTitle}</p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Rating
          </label>
          <div className="flex gap-2">{getRatingStars(formData.rating)}</div>
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
            Name
          </label>
          <input
            id="name"
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="customerEmail"
            value={formData.customerEmail}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-900 mb-2">
            Review Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Summarize your review"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-900 mb-2">
            Review Details
          </label>
          <textarea
            id="body"
            name="body"
            value={formData.body}
            onChange={handleChange}
            placeholder="Tell us more about your experience"
            rows={5}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
            disabled={loading}
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  )
}
