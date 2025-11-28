# Clothing Shopping Platform - Frontend (React)

Frontend React application for the clothing shopping platform built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Backend API Gateway running (port 5000)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your API Gateway URL (default: http://localhost:5000)

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## 🔧 Configuration

### API Connection

The frontend connects to the backend API Gateway. Make sure:

1. **Backend services are running:**
   - API Gateway: http://localhost:5000
   - User Service: http://localhost:5001
   - Product Service: http://localhost:5002
   - Cart Service: http://localhost:5003
   - Order Service: http://localhost:5004
   - Payment Service: http://localhost:5005

2. **Environment Variables:**
   - `VITE_API_URL`: Backend API Gateway URL (default: http://localhost:5000)

3. **CORS Configuration:**
   - The API Gateway is configured to accept requests from:
     - http://localhost:3000 (Vite dev server)
     - http://localhost:5173 (Vite default port)
     - http://localhost:5174

### Troubleshooting Connection Issues

If you're having trouble connecting to the backend:

1. **Check if backend is running:**
   ```bash
   curl http://localhost:5000/health
   ```
   Should return: `{"status":"OK","service":"API Gateway"}`

2. **Check browser console:**
   - Open browser DevTools (F12)
   - Check Console tab for API errors
   - Check Network tab to see if requests are being made

3. **Verify API URL:**
   - Check `.env` file has correct `VITE_API_URL`
   - Restart dev server after changing `.env`

4. **Check CORS:**
   - Make sure your frontend URL is in the API Gateway CORS whitelist
   - Check browser console for CORS errors

5. **Network Issues:**
   - Ensure all backend services are running
   - Check firewall settings
   - Verify ports are not blocked

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── store/          # State management (Zustand)
│   ├── services/       # API services
│   ├── types/          # TypeScript types
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Entry point
├── public/             # Static assets
└── package.json
```

## 🎨 Features

- Product catalog with filters
- Shopping cart
- User authentication
- Order management
- Responsive design
- Modern UI with Tailwind CSS

## 📦 Technology Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router
- **HTTP Client**: Axios
- **Build Tool**: Vite

## 🔌 API Integration

The frontend communicates with the backend API Gateway at `http://localhost:5000/api`.

### API Endpoints Used:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update user profile
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details
- `GET /api/categories` - List categories
- `GET /api/brands` - List brands
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart
- `GET /api/orders` - Get orders
- `POST /api/orders` - Create order

## 📝 License

ISC
