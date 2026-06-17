import React from 'react'
import { TrendingDown, Star, Truck } from 'lucide-react'

export const ProductCard = ({ product }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
      <div className="p-6">
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-slate-900">
          {product.product_title}
        </h3>
        
        <div className="mb-4">
          <p className="mb-1 text-2xl font-bold text-primary">
            ₹{product.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}
          </p>
          {product.discount_percentage > 0 && (
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-secondary" />
              <span className="text-sm font-semibold text-secondary">
                {product.discount_percentage.toFixed(0)}% off
              </span>
            </div>
          )}
        </div>

        <div className="mb-4 flex items-center gap-4 text-sm text-slate-700">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="font-semibold">{product.rating}</span>
          </div>
          
          {product.delivery_charges > 0 && (
            <div className="flex items-center gap-1">
              <Truck className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">₹{product.delivery_charges.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
            </div>
          )}
        </div>

        <a
          href={product.product_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full rounded-xl bg-primary px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          View on {product.website_name}
        </a>
      </div>
      <div className="border-t border-slate-100 bg-slate-50/80 px-6 py-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{product.website_name}</p>
      </div>
    </div>
  )
}

export const ResultsTable = ({ products }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[720px] w-full">
        <thead className="border-b border-slate-200 bg-slate-50/90">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Website</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Price</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Discount</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Rating</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Delivery</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white/90">
          {products.map((product, idx) => (
            <tr key={idx} className="transition-colors hover:bg-slate-50/80">
              <td className="px-6 py-4 text-sm">{product.website_name}</td>
              <td className="px-6 py-4 text-sm font-semibold text-primary">₹{product.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
              <td className="px-6 py-4 text-sm">
                {product.discount_percentage > 0 ? (
                  <span className="text-secondary font-semibold">{product.discount_percentage.toFixed(0)}%</span>
                ) : (
                  <span className="text-slate-400">—</span>
                )}
              </td>
              <td className="px-6 py-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  {product.rating}
                </div>
              </td>
              <td className="px-6 py-4 text-sm">₹{product.delivery_charges.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
              <td className="px-6 py-4 text-sm">
                <a
                  href={product.product_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="loading-spinner mb-4"></div>
      <p className="text-sm text-slate-600">Comparing prices across marketplaces...</p>
    </div>
  )
}

export const ErrorMessage = ({ message }) => {
  return (
    <div className="mb-4 rounded-2xl border border-red-200 bg-red-50/90 p-4 shadow-sm">
      <p className="font-semibold text-red-800">Error</p>
      <p className="text-sm text-red-700">{message}</p>
    </div>
  )
}

export const EmptyState = () => {
  return (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-14 text-center shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur">
      <p className="text-lg font-semibold text-slate-900">Enter a product URL or upload an image to get started</p>
      <p className="mt-2 text-sm text-slate-600">
        SmartSaver will compare matches, sort them by value, and let you switch between grid and table views.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-600">
        <span className="rounded-full bg-slate-100 px-3 py-1">Paste a marketplace link</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">Upload a product photo</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">Sort by savings</span>
      </div>
    </div>
  )
}
