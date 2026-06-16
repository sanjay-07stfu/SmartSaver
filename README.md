# SmartSaver - AI-Powered Price Comparison Platform

A full-stack e-commerce price comparison web application that helps users find the lowest prices across multiple online marketplaces.

## Features

✅ **URL Comparison** - Compare prices by entering product URLs from Amazon, Flipkart, Meesho, Myntra, Ajio, and Snapdeal
✅ **Image Search** - Upload product images to search for similar items across marketplaces
✅ **Real-Time Price Tracking** - Get instant price comparisons with discounts and ratings
✅ **Price History** - Track price changes over time for specific products
✅ **Modern UI** - Responsive React frontend with sorting, filtering, and pagination
✅ **Fast Performance** - In-memory TTL caching for frequently compared products
✅ **MongoDB Persistence** - Store search history and price data for analytics

## Tech Stack

**Frontend:**
- React 18.3
- Vite (build tool)
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP client)

**Backend:**
- FastAPI (Python web framework)
- Uvicorn (ASGI server)
- Motor (async MongoDB driver)
- BeautifulSoup4 (web scraping)
- Playwright (browser automation)
- Pydantic (data validation)

**Database:**
- MongoDB (document storage)

## Project Structure

```
SmartSaver/
├── frontend/                    # React Vite app
│   ├── src/
│   │   ├── App.jsx             # Main app component
│   │   ├── components.jsx       # Reusable UI components
│   │   ├── api.js              # API client
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # Tailwind styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                     # FastAPI app
│   ├── app/
│   │   ├── main.py             # FastAPI application
│   │   ├── api/
│   │   │   └── routes/
│   │   │       ├── compare.py  # Comparison endpoints
│   │   │       └── history.py  # Price history endpoints
│   │   ├── core/
│   │   │   ├── config.py       # Settings & configuration
│   │   │   └── logging.py      # Logging setup
│   │   ├── db/
│   │   │   └── mongodb.py      # MongoDB connection
│   │   ├── services/
│   │   │   ├── comparison.py   # Comparison business logic
│   │   │   ├── history.py      # Price history service
│   │   │   ├── persistence.py  # Database operations
│   │   │   ├── scraper.py      # Web scraping
│   │   │   ├── alerts.py       # Email alerts
│   │   │   └── marketplace.py  # Marketplace profiles
│   │   ├── schemas/
│   │   │   └── comparison.py   # Pydantic models
│   │   ├── utils/
│   │   │   ├── parsing.py      # URL parsing
│   │   │   └── cache.py        # TTL cache implementation
│   │   └── models/
│   │       └── comparison.py   # Database models
│   ├── requirements.txt
│   ├── .env.example
│   └── .venv/
│
└── README.md                    # This file
```

## Setup Instructions

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.11+ (for backend)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   .venv\Scripts\Activate.ps1  # Windows
   # or
   source .venv/bin/activate   # Mac/Linux
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Configure environment:
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and other settings
   ```

5. Start the backend server:
   ```bash
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

   Backend API will be available at: **http://127.0.0.1:8000**
   API docs (Swagger UI): **http://127.0.0.1:8000/docs**

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend will be available at: **http://localhost:5173**

### Running Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## API Endpoints

### POST `/compare-url`
Compare a product by URL.

**Request:**
```json
{
  "product_url": "https://amazon.com/dp/PRODUCT_ID"
}
```

**Response:**
```json
{
  "source_url": "https://amazon.com/dp/...",
  "source_marketplace": "amazon",
  "product_title": "Product Name",
  "matched_products": [
    {
      "website_name": "Flipkart",
      "product_title": "Product Name",
      "price": 499.99,
      "discount_percentage": 15.0,
      "rating": 4.5,
      "product_url": "https://flipkart.com/...",
      "delivery_charges": 0.0
    }
  ],
  "total_matches": 5
}
```

### POST `/compare-image`
Compare a product by uploading an image.

**Request:** Multipart form data with image file

**Response:**
```json
{
  "identified_title": "Product Name",
  "matched_products": [...],
  "total_matches": 5
}
```

### GET `/price-history/{product_id}`
Get price history for a specific product.

**Response:**
```json
[
  {
    "product_id": "amazon_product_name",
    "website_name": "Amazon",
    "price": 599.99,
    "recorded_at": "2026-06-14T18:30:00Z"
  }
]
```

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "service": "SmartSaver API"
}
```

## Environment Variables

Create a `.env` file in the backend folder:

```env
APP_NAME=SmartSaver API
ENVIRONMENT=development
LOG_LEVEL=INFO

# MongoDB
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=smartsaver

# Email Alerts (optional)
ALERTS_FROM_EMAIL=your-email@gmail.com
ALERTS_SMTP_HOST=smtp.gmail.com
ALERTS_SMTP_PORT=587
ALERTS_SMTP_USERNAME=your-email@gmail.com
ALERTS_SMTP_PASSWORD=your-app-password
ALERTS_SMTP_USE_TLS=true
```

## Features in Detail

### 1. URL Comparison
- Extract product title from URL
- Detect marketplace source
- Search for same product on other marketplaces
- Return comparison with prices, discounts, ratings, and delivery charges
- Cache results for 5 minutes

### 2. Image Search
- Upload product images
- Extract filename as product hint
- Generate image hash for cache key
- Compare visually similar products across marketplaces
- Return top 5 cheapest matches

### 3. Price Tracking
- Store each comparison in MongoDB
- Track price history over time
- Enable price drop alert notifications
- Support custom price watch alerts

### 4. Performance Optimization
- In-memory TTL cache for repeated searches
- Async/await for non-blocking operations
- Connection pooling with MongoDB
- Request timeout handling
- Error recovery and logging

## Supported Marketplaces

- ✅ Amazon
- ✅ Flipkart
- ✅ Meesho
- ✅ Myntra
- ✅ Ajio
- ✅ Snapdeal

## License

MIT License - See LICENSE file for details
