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
      // Validate and normalize shop URL
      let shop = shopUrl.trim().toLowerCase().replace(/\s+/g, '')
      
      // Remove protocol if user included it
      shop = shop.replace(/^https?:\/\//, '')
      shop = shop.replace(/\/admin.*/, '') // Remove /admin path if included
      
      if (!shop) {
        throw new Error('Please enter a valid Shopify store name')
      }

      // Handle different input formats
      if (shop.includes('myshopify.com')) {
        // User entered full domain
        if (!shop.match(/^[a-z0-9\-]+\.myshopify\.com$/)) {
          throw new Error('Invalid Shopify store URL format. Use: "storename" or "storename.myshopify.com"')
        }
      } else if (shop.includes('.')) {
        // User entered a custom domain - not supported in this flow
        throw new Error('Please use your Shopify store name (e.g., "mystore") or full Shopify URL (e.g., "mystore.myshopify.com")')
      } else {
        // User entered just the store name - add .myshopify.com
        if (!shop.match(/^[a-z0-9\-]+$/)) {
          throw new Error('Store name can only contain letters, numbers, and hyphens')
        }
        shop = `${shop}.myshopify.com`
      }

      // Validate API Key exists
      const apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
      if (!apiKey) {
        throw new Error('Shopify API key is not configured. Please contact support.')
      }

      const scopes = ['read_products', 'read_orders', 'write_products']
      const redirectUri = `${window.location.origin}/api/auth/callback`

      // Build OAuth URL with proper encoding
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
              Shopify Store Name
            </label>
            <input
              id="shop"
              type="text"
              placeholder="e.g., mystore or mystore.myshopify.com"
              value={shopUrl}
              onChange={(e) => setShopUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
              disabled={loading}
              autoComplete="off"
            />
            <div className="text-xs text-gray-500 mt-2 space-y-1">
              <p className="font-medium">Examples:</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li><code className="bg-gray-100 px-1 rounded">mystore</code> (store name only)</li>
                <li><code className="bg-gray-100 px-1 rounded">mystore.myshopify.com</code> (full domain)</li>
              </ul>
              <p className="mt-2 text-gray-600">Find your store name: Admin → Settings → General</p>
            </div>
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
