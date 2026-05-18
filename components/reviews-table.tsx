'use client'

import { useState } from 'react'
import type { Review } from '@/types/review'

interface ReviewsTableProps {
  reviews: Review[]
  onUpdateReview: (id: string, status: string, isEnabled: boolean) => Promise<void>
  onDeleteReview: (id: string) => Promise<void>
}

export function ReviewsTable({
  reviews,
  onUpdateReview,
  onDeleteReview,
}: ReviewsTableProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState<string | null>(null)

  const getRatingStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  const handleStatusChange = async (id: string, newStatus: string, isEnabled: boolean) => {
    try {
      setLoading(id)
      await onUpdateReview(id, newStatus, isEnabled)
    } finally {
      setLoading(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this review?')) {
      try {
        setLoading(id)
        await onDeleteReview(id)
      } finally {
        setLoading(null)
      }
    }
  }

  if (reviews.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-500">No reviews yet</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Product</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Customer</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Rating</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Review</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Enabled</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr
              key={review.id}
              className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
              onClick={() => setSelectedId(selectedId === review.id ? null : review.id)}
            >
              <td className="px-6 py-4 font-medium text-gray-900">
                {review.product_title}
              </td>
              <td className="px-6 py-4 text-gray-700">
                <div>{review.customer_name}</div>
                <div className="text-xs text-gray-500">{review.customer_email}</div>
              </td>
              <td className="px-6 py-4">
                <span className="text-yellow-500 font-semibold">
                  {getRatingStars(review.rating)}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-700 max-w-xs">
                <div className="font-medium">{review.title}</div>
                <div className="text-xs text-gray-500 truncate">{review.body}</div>
              </td>
              <td className="px-6 py-4">
                <select
                  value={review.status}
                  onChange={(e) =>
                    handleStatusChange(review.id, e.target.value, review.is_enabled)
                  }
                  disabled={loading === review.id}
                  className={`px-3 py-1 rounded text-sm font-medium border-0 cursor-pointer ${getStatusColor(
                    review.status
                  )}`}
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleStatusChange(review.id, review.status, !review.is_enabled)
                  }}
                  disabled={loading === review.id}
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    review.is_enabled
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {review.is_enabled ? 'Yes' : 'No'}
                </button>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(review.id)
                  }}
                  disabled={loading === review.id}
                  className="text-red-600 hover:text-red-800 font-medium disabled:opacity-50"
                >
                  {loading === review.id ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedId && (
        <div className="bg-gray-50 border-t border-gray-200 p-6">
          {reviews.find((r) => r.id === selectedId) && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Review Details</h4>
              <p className="text-gray-700 whitespace-pre-wrap">
                {reviews.find((r) => r.id === selectedId)?.body}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
