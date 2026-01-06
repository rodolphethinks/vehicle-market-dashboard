# 🚗 Korean Vehicle Market Dashboard

A beautiful, interactive dashboard for analyzing Korean 7-seater vehicle market data.

## Features

- 📊 **Interactive Charts** - Line, Bar, Doughnut, and Polar charts with save-as-image
- 📁 **CSV Upload** - Drag & drop or click to upload your data
- 📝 **NotebookLM Export** - Generate markdown reports for AI analysis
- 📱 **Responsive Design** - Works on desktop and mobile
- ⚡ **Client-Side Processing** - No backend needed, all processing in browser

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Chart.js** - Visualizations
- **PapaParse** - CSV parsing

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## CSV Format

The dashboard expects a CSV with:
- **Row 1**: Year headers (2024년, 2025년)
- **Row 2**: Month headers (1월, 2월, etc.)
- **Data rows**: Vehicle sales data

## Deployment

This project is optimized for Vercel:

```bash
npm run build
# Deploy dist/ folder to Vercel
```

## Author

Built by Rodolphe Bouvier - AI Team
