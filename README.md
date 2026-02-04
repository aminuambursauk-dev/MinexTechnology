# Minex Technology - Enterprise IT Solutions

> Professional website implementation for Minex Technology Solution Ltd.

![Minex Technology](https://raw.githubusercontent.com/minex-technology/branding/main/banner.png) 
*(Note: Replace with actual banner URL if available)*

## Overview
Minex Technology is a strategic technology partner providing enterprise-grade software development, cloud infrastructure, and AI solutions. This repository contains the source code for the official corporate website.

**Live URL**: `http://localhost:3000` (Local)

## Tech Stack
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email Service**: [EmailJS](https://www.emailjs.com/)

## Features
- ⚡ **High Performance**: Built on Vite for instant HMR and optimized production builds.
- 🌙 **Dark Mode**: Fully supported system-aware dark mode.
- 📱 **Responsive**: Mobile-first design architecture.
- 📧 **Working Contact Form**: Integrated with EmailJS for serverless email delivery.
- 🧩 **Modular Architecture**: Component-based structure for maintainability.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-org/minex-technology.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration
Create a `.env` file in the root directory with your EmailJS credentials:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Running Locally
Start the development server:
```bash
npm run dev
```

### Building for Production
Create a production-ready build in the `dist/` directory:
```bash
npm run build
```

## Deployment
This project is static-site compatible and can be deployed to Vercel, Netlify, or AWS S3/CloudFront.

---
© 2026 Minex Technology Solution Ltd. All rights reserved.
