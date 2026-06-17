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
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_28%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_42%,_#f8fafc_100%)] text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.55)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />

      {/* Header */}
      <header className="relative border-b border-white/60 bg-white/70 shadow-sm shadow-slate-200/60 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">SmartSaver</h1>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">
                Compare prices across marketplaces, switch views instantly, and move from search to savings faster.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
              Fast price comparison
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Search Section */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur md:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* URL Search */}
            <div>
              <h2 className="mb-4 text-lg font-semibold text-slate-800">Search by URL</h2>
              <form onSubmit={handleURLSearch}>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="url"
                    placeholder="https://amazon.com/dp/..."
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-4 focus:ring-blue-100"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    <Search className="w-5 h-5" />
                    Search
                  </button>
                </div>
              </form>
            </div>

            {/* Image Upload */}
            <div>
              <h2 className="mb-4 text-lg font-semibold text-slate-800">Search by Image</h2>
              <form onSubmit={handleImageUpload} className="flex flex-col gap-2 sm:flex-row">
                <label className="flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-primary px-4 py-3 transition-colors hover:bg-blue-50">
                  <div className="text-center">
                    <Upload className="w-5 h-5 text-primary mx-auto mb-1" />
                    <span className="text-sm text-slate-600">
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
                  className="rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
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
            <div className="mb-6 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {results.product_title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Found {results.total_matches} matches from {results.source_marketplace}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-slate-700 outline-none focus:border-primary focus:ring-4 focus:ring-blue-100"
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
              <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedProducts.map((product, idx) => (
                  <ProductCard key={idx} product={product} />
                ))}
              </div>
            ) : (
              <div className="mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
                <ResultsTable products={paginatedProducts} />
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`rounded-xl px-4 py-2 transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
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
      <footer className="relative mt-16 border-t border-white/60 bg-slate-950/90 py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-slate-300">SmartSaver &copy; 2026. Find better prices, save more money.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
