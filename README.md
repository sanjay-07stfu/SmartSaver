# SmartSaver - AI-Powered Price Comparison Platform

A full-stack e-commerce price comparison web application that helps users find the lowest prices across multiple online marketplaces.

## Features

✅ **URL Comparison** - Compare prices by entering product URLs from Amazon, Flipkart, Meesho, Myntra, Ajio, and Snapdeal
✅ **Image Search** - Upload product images to search for similar items across marketplaces
✅ **Real-Time Price Tracking** - Get instant price comparisons with discounts and ratings
✅ **Price History** - Track price changes over time for specific products
✅ **Modern UI** - Responsive React frontend with sorting, filtering, and pagination
✅ **Fast Performance** - In-memory TTL caching for frequently compared products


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

