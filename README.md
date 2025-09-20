# CNAPP Dashboard — React + Vite (Complete)

Deploy link: https://symphonious-banoffee-8488e8.netlify.app/  
Repository: https://github.com/Yaminisah1/AccuKnoxAssignment.git

A lightweight, production-style dashboard built with React, Vite and Redux Toolkit. Charts are rendered with Recharts and widgets are driven by a JSON config. The UI includes donut charts with center totals, stacked horizontal bars, empty/no-data placeholders, and a right-side add-widget drawer.

## Table of contents
- Project overview
- Live demo and repo
- Features
- Tech stack
- Quick start (local)
- Build and preview
- Deploy to Netlify
- JSON configuration
- Customization notes
- Troubleshooting
- Contributing
- License

## Project overview
This repository contains a fully working dashboard that reads categories and widgets from `dashboard.json` and renders visual widgets:
- Donut charts with center totals and legend (Cloud Accounts, Risk Assessment)
- Stacked horizontal bars (Image Risk, Image Security)
- Empty/no-data placeholder (alerts)
- Add-widget drawer with templates
State is managed with Redux Toolkit. The UI is plain React + CSS so it is easy to customize.

## Live demo and repo
- Deploy link : https://symphonious-banoffee-8488e8.netlify.app/  
- GitHub: https://github.com/Yaminisah1/AccuKnoxAssignment.git

## Features
- Dynamic dashboard generated from `dashboard.json`
- Donut charts and stacked bars using Recharts
- Add/remove/toggle widgets (local state)
- Right-side drawer to add widgets
- Responsive three-column grid that collapses on small screens

## Tech stack
- React 18
- Vite
- Redux Toolkit
- Recharts
- Plain CSS
- Node 16+ recommended

## Quick start (local)
Prerequisites:
- Node.js 16 or later
- npm

Commands:
```bash
# clone repo (if not already)
git clone https://github.com/Yaminisah1/AccuKnoxAssignment.git
cd AccuKnoxAssignment

# install deps
npm install

# start dev server
npm run dev
# open http://localhost:5173
