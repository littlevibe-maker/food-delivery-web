# 🍕 Food Delivery Web Application

A modern, responsive food delivery web application built with React and Vite.

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://app.netlify.com/sites/food-delivery-sample/deploys)

## 🚀 Live Demo

[View Live Application](https://food-delivery-sample.netlify.app)

## ✨ Features

- 🏠 **Home Page** - Browse available food items and restaurants
- 🔐 **User Authentication** - Secure login system
- ⚙️ **Settings** - Customize your user preferences
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Clean and intuitive user interface
- ⚡ **Fast Performance** - Built with Vite for optimal speed

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** CSS3
- **Deployment:** Netlify

## 📁 Project Structure

```
food-delivery-web/
├── src/
│   ├── assets/          # Images, icons, and static files
│   ├── components/      # Reusable React components
│   │   └── navbar/      # Navigation bar component
│   ├── pages/           # Page components
│   │   ├── home/        # Home page
│   │   ├── login/       # Login page
│   │   └── settings/    # Settings page
│   ├── App.jsx          # Main App component
│   ├── App.css          # Global styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Base styles
├── public/              # Public assets
├── package.json         # Project dependencies
└── vite.config.js       # Vite configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/food-delivery-web.git
cd food-delivery-web
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

This project uses Vite with the following plugins:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) - Uses Babel for Fast Refresh
- ESLint - Code linting and formatting

## 🌐 Deployment

This application is deployed on Netlify. To deploy your own version:

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

---

Made with ❤️ and React
