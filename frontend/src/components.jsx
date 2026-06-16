import React from 'react'
import { TrendingDown, Star, Truck } from 'lucide-react'

export const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {product.product_title}
        </h3>
        
        <div className="mb-4">
          <p className="text-2xl font-bold text-primary mb-1">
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

        <div className="flex items-center gap-4 mb-4 text-sm">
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
          className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors inline-block text-center"
        >
          View on {product.website_name}
        </a>
      </div>
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-600">{product.website_name}</p>
      </div>
    </div>
  )
}

export const ResultsTable = ({ products }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Website</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Discount</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Delivery</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {products.map((product, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm">{product.website_name}</td>
              <td className="px-6 py-4 text-sm font-semibold text-primary">₹{product.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
              <td className="px-6 py-4 text-sm">
                {product.discount_percentage > 0 ? (
                  <span className="text-secondary font-semibold">{product.discount_percentage.toFixed(0)}%</span>
                ) : (
                  <span className="text-gray-400">—</span>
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
      <p className="text-gray-600 text-sm">Comparing prices across marketplaces...</p>
    </div>
  )
}

export const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
      <p className="text-red-800 font-semibold">Error</p>
      <p className="text-red-700 text-sm">{message}</p>
    </div>
  )
}

export const EmptyState = () => {
  return (
    <div className="text-center py-12">
      <p className="text-gray-600 text-lg">Enter a product URL or upload an image to get started</p>
    </div>
  )
}
