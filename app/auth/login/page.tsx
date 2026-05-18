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
      shop = shop.replace(/\/$/, '') // Remove trailing slash
      
      if (!shop) {
        throw new Error('Please enter your Shopify store name')
      }

      // Handle different input formats
      if (shop.includes('myshopify.com')) {
        // User entered full domain
        if (!shop.match(/^[a-z0-9\-]+\.myshopify\.com$/)) {
          throw new Error(
            'Invalid store URL format.\n\n' +
            'Examples of valid formats:\n' +
            '• mystore\n' +
            '• mystore.myshopify.com\n' +
            '• https://mystore.myshopify.com\n\n' +
            'To find your store name:\n' +
            '1. Go to Shopify Admin\n' +
            '2. Click Settings → General\n' +
            '3. Look for "Your Store" section'
          )
        }
      } else if (shop.includes('.')) {
        // User entered a custom domain - not supported in this flow
        throw new Error(
          'Custom domains are not supported yet.\n\n' +
          'Please use your Shopify store name instead:\n' +
          '• Find it in Shopify Admin → Settings → General\n' +
          '• Enter just the name (e.g., "mystore")\n' +
          '• Or use the full Shopify domain (e.g., "mystore.myshopify.com")'
        )
      } else {
        // User entered just the store name - validate and add .myshopify.com
        if (!shop.match(/^[a-z0-9\-]+$/)) {
          throw new Error(
            'Store name can only contain lowercase letters, numbers, and hyphens.\n\n' +
            'Example: "my-store" is valid, but "My Store!" is not.\n\n' +
            'To find your correct store name:\n' +
            '1. Go to Shopify Admin\n' +
            '2. Click Settings → General\n' +
            '3. Copy the store name from there'
          )
        }
        shop = `${shop}.myshopify.com`
      }

      // Validate API Key exists
      const apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
      if (!apiKey) {
        throw new Error('Shopify API key is not configured. Please contact support.')
      }

      const scopes = ['read_products', 'read_orders', 'write_products']
      
      // Use configured redirect URL or fall back to current origin
      const redirectUri = process.env.NEXT_PUBLIC_SHOPIFY_REDIRECT_URI || 
        `${window.location.origin}/api/auth/callback`

      // Build OAuth URL with proper encoding
      const authUrl = `https://${shop}/admin/oauth/authorize?client_id=${apiKey}&scope=${scopes.join(',')}&redirect_uri=${encodeURIComponent(redirectUri)}`
      
      console.log('[v0] OAuth URL:', authUrl)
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
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm whitespace-pre-line">
            <p className="font-semibold mb-2">Oops! There's an issue:</p>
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
            <div className="text-xs text-gray-600 mt-3 space-y-2 bg-blue-50 p-3 rounded border border-blue-100">
              <p className="font-semibold text-blue-900">How to find your store name:</p>
              <ol className="list-decimal list-inside space-y-1 text-blue-800">
                <li>Go to your Shopify Admin Dashboard</li>
                <li>Click <strong>Settings</strong> (bottom left)</li>
                <li>Click <strong>General</strong></li>
                <li>Copy your store URL from "Your Store" section</li>
              </ol>
              <p className="font-semibold text-blue-900 mt-2">Then enter one of these:</p>
              <ul className="list-disc list-inside space-y-1 text-blue-800">
                <li><code className="bg-white px-1 rounded border">mystore</code> — just the name</li>
                <li><code className="bg-white px-1 rounded border">mystore.myshopify.com</code> — full domain</li>
              </ul>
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
