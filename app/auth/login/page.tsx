'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [shopUrl, setShopUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Normalize shop URL
      let shop = shopUrl.trim().toLowerCase()
      if (!shop.includes('.')) {
        shop = `${shop}.myshopify.com`
      }

      // Redirect to Shopify OAuth
      const apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
      const scopes = ['read_products', 'read_orders', 'write_products']
      const redirectUri = `${window.location.origin}/api/auth/callback`

      const authUrl = `https://${shop}/admin/oauth/authorize?client_id=${apiKey}&scope=${scopes.join(',')}&redirect_uri=${encodeURIComponent(redirectUri)}`
      window.location.href = authUrl
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reviews Manager</h1>
          <p className="text-gray-600">Manage your Shopify product reviews</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="shop" className="block text-sm font-medium text-gray-700 mb-2">
              Shopify Store URL
            </label>
            <input
              id="shop"
              type="text"
              placeholder="your-store or your-store.myshopify.com"
              value={shopUrl}
              onChange={(e) => setShopUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter your Shopify store name or full URL
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Redirecting to Shopify...' : 'Install App'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            You will be redirected to Shopify to authorize this app
          </p>
        </div>
      </div>
    </div>
  )
}
