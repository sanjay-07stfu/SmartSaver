import axios from 'axios'

const API_BASE_URL = 'http://127.0.0.1:8000'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const compareURL = async (productUrl) => {
  const response = await apiClient.post('/compare-url', {
    product_url: productUrl,
  })
  return response.data
}

export const compareImage = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await apiClient.post('/compare-image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export const getPriceHistory = async (productId) => {
  const response = await apiClient.get(`/price-history/${productId}`)
  return response.data
}
