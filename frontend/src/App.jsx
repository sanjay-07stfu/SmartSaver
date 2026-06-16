import React, { useState } from 'react'
import { Search, Upload, LayoutGrid, List } from 'lucide-react'
import { compareURL, compareImage } from './api'
import {
  ProductCard,
  ResultsTable,
  LoadingSpinner,
  ErrorMessage,
  EmptyState,
} from './components'
import './index.css'

function App() {
  const [productUrl, setProductUrl] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('price')
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 6

  const handleURLSearch = async (e) => {
    e.preventDefault()
    if (!productUrl.trim()) {
      setError('Please enter a product URL')
      return
    }

    setLoading(true)
    setError('')
    try {
      const data = await compareURL(productUrl)
      setResults(data)
      setCurrentPage(1)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to compare product')
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e) => {
    e.preventDefault()
    if (!selectedFile) {
      setError('Please select an image file')
      return
    }

    setLoading(true)
    setError('')
    try {
      const data = await compareImage(selectedFile)
      setResults(data)
      setCurrentPage(1)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to compare image')
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const getSortedProducts = () => {
    if (!results?.matched_products) return []

    const products = [...results.matched_products]
    switch (sortBy) {
      case 'price':
        return products.sort((a, b) => a.price - b.price)
      case 'rating':
        return products.sort((a, b) => b.rating - a.rating)
      case 'discount':
        return products.sort((a, b) => b.discount_percentage - a.discount_percentage)
      default:
        return products
    }
  }

  const sortedProducts = getSortedProducts()
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage)
  const startIdx = (currentPage - 1) * itemsPerPage
  const paginatedProducts = sortedProducts.slice(startIdx, startIdx + itemsPerPage)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-primary">SmartSaver</h1>
          <p className="text-gray-600 mt-1">Find the best prices across e-commerce marketplaces</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* URL Search */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Search by URL</h2>
              <form onSubmit={handleURLSearch}>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://amazon.com/dp/..."
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-primary hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Search className="w-5 h-5" />
                    Search
                  </button>
                </div>
              </form>
            </div>

            {/* Image Upload */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Search by Image</h2>
              <form onSubmit={handleImageUpload} className="flex gap-2">
                <label className="flex-1 flex items-center justify-center px-4 py-3 border-2 border-dashed border-primary rounded-lg cursor-pointer hover:bg-blue-50 transition-colors">
                  <div className="text-center">
                    <Upload className="w-5 h-5 text-primary mx-auto mb-1" />
                    <span className="text-sm text-gray-600">
                      {selectedFile ? selectedFile.name : 'Click to upload'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setSelectedFile(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Upload
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && <ErrorMessage message={error} />}

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Results */}
        {results && !loading && (
          <div>
            {/* Results Header */}
            <div className="bg-white rounded-xl shadow p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {results.product_title}
                  </h2>
                  <p className="text-gray-600 text-sm mt-1">
                    Found {results.total_matches} matches from {results.source_marketplace}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="price">Sort by Price</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="discount">Sort by Discount</option>
                  </select>

                  {/* View Toggle */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-primary text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <LayoutGrid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('table')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'table'
                          ? 'bg-primary text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Content */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {paginatedProducts.map((product, idx) => (
                  <ProductCard key={idx} product={product} />
                ))}
              </div>
            ) : (
              <div className="mb-8">
                <ResultsTable products={paginatedProducts} />
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!results && !loading && <EmptyState />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">SmartSaver &copy; 2026. Find better prices, save more money.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
