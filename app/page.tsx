import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Shopify Reviews Manager
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Manage and moderate customer reviews for your Shopify store
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                📊
              </div>
              <h3 className="text-xl font-bold text-gray-900">Admin Dashboard</h3>
            </div>
            <p className="text-gray-600">
              View, approve, reject, and manage all customer reviews in one centralized dashboard.
              Filter by status and enable or disable reviews with a single click.
            </p>
            <Link
              href="/auth/login"
              className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Go to Dashboard
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                ⭐
              </div>
              <h3 className="text-xl font-bold text-gray-900">Customer Reviews</h3>
            </div>
            <p className="text-gray-600">
              Allow customers to submit reviews directly through a public form. Support both custom
              submissions and native Shopify product reviews.
            </p>
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Public review forms are embedded on your product pages
              </p>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl mt-1">✓</span>
              <div>
                <h4 className="font-semibold text-gray-900">Dual Review Sources</h4>
                <p className="text-gray-600 text-sm">
                  Manage reviews from both public form submissions and Shopify&apos;s native review system
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl mt-1">✓</span>
              <div>
                <h4 className="font-semibold text-gray-900">Moderation Controls</h4>
                <p className="text-gray-600 text-sm">
                  Approve, reject, or delete reviews with granular control
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl mt-1">✓</span>
              <div>
                <h4 className="font-semibold text-gray-900">Enable/Disable Visibility</h4>
                <p className="text-gray-600 text-sm">
                  Quickly toggle review visibility without deleting them
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl mt-1">✓</span>
              <div>
                <h4 className="font-semibold text-gray-900">Secure Authentication</h4>
                <p className="text-gray-600 text-sm">
                  OAuth integration with Shopify for secure app authorization
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl mt-1">✓</span>
              <div>
                <h4 className="font-semibold text-gray-900">Real-time Updates</h4>
                <p className="text-gray-600 text-sm">
                  View customer reviews as they come in from your store
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
          <Link
            href="/auth/login"
            className="inline-block px-8 py-3 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Install App
          </Link>
        </div>
      </div>
    </div>
  )
}
