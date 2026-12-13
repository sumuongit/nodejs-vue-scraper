# Web Scraping Monitoring Dashboard

A Vue 3-based web dashboard for monitoring scraped web content, managing source websites and keywords, and viewing scraping results through an external REST API.

## Features

- **Monitoring Dashboard:** Displays summary statistics for registered websites, configured keywords and collected results.
- **Scraped Results:** Presents collected records in a paginated data table with date and keyword filtering.
- **Website Management:** Add, update, delete and search registered source websites.
- **Keyword Management:** Manage scraping keywords through CRUD operations.
- **CSV Upload:** Import website information using CSV files.
- **Scheduled Scraping Configuration:** Configure the periodic scraping interval through the dashboard.
- **Automatic Refresh:** Refreshes dashboard results periodically.
- **Authentication:** Provides login, password recovery and token-based access control.

## Technology Stack

- Vue 3
- TypeScript
- Vuetify 3
- Pinia
- Vue Router
- Axios
- VueUse
- Vite

## Backend Integration

The application communicates with an external backend service through REST APIs for authentication, website and keyword management, scraping configuration and result retrieval.

**Note:** The backend service and web-scraping engine are not included in this repository.

## Getting Started

### Prerequisites

- Node.js
- npm
- Access to a compatible backend API service

### Installation

```bash
git clone https://github.com/sumuongit/vue-web-scraping-dashboard.git
cd vue-web-scraping-dashboard
npm install
```

### Configuration

Configure the backend API base URL using an environment variable:

```env
VITE_BACKEND_URL=your_backend_api_url
```

Ensure the frontend API requests use this configuration consistently.

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Project Scope

This repository contains the frontend dashboard and its API integration. Scraping operations, data collection and backend processing are handled by an external service.
