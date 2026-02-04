# Inventory Management System - Frontend

This is a React-based frontend for managing products and suppliers, connected to a FastAPI backend with PostgreSQL database.

## Features

- **Supplier Management**: Add, edit, delete, and view suppliers
- **Product Management**: Add, edit, delete, and view products with supplier associations
- **Email Notifications**: Send emails to suppliers about products
- **Dashboard Statistics**: Real-time display of total products, suppliers, and inventory value
- **Responsive Design**: Works well on desktop and mobile devices
- **Form Validation**: Client-side validation for all forms

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- FastAPI backend running on port 8000 (see backend documentation)

## Setup Instructions

1. **Clone or navigate to the frontend directory**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000 (must be running separately)

## CORS Configuration

The FastAPI backend is configured to allow requests from:
- `http://localhost:3000` (standard React dev server)
- `http://localhost:5173` (Vite dev server)

This enables seamless communication between the frontend and backend during development.

## API Integration

The frontend communicates with the FastAPI backend through the following endpoints:

### Supplier Endpoints
- `GET /supplier` - Get all suppliers
- `GET /supplier/{id}` - Get a specific supplier
- `POST /supplier` - Create a new supplier
- `PUT /supplier/{id}` - Update a supplier
- `DELETE /supplier/{id}` - Delete a supplier

### Product Endpoints
- `GET /product` - Get all products
- `GET /product/{id}` - Get a specific product
- `POST /product/{supplier_id}` - Create a new product for a supplier
- `PUT /product/{id}` - Update a product
- `DELETE /product/{id}` - Delete a product

### Email Endpoint
- `POST /email/{product_id}` - Send an email to the supplier of a product

## Project Structure

```
src/
├── components/           # React components
│   ├── Layout.jsx       # Main layout with navigation
│   ├── SupplierManagement.jsx  # Supplier CRUD operations
│   └── ProductManagement.jsx   # Product CRUD operations
├── services/            # API service layer
│   └── ApiService.js    # Centralized API calls
├── App.jsx              # Main App component
├── App.css              # Global styles
└── index.css            # Tailwind CSS imports
```

## Environment Configuration

The application is configured to connect to the backend at `http://localhost:8000`. If you need to change this, update the `API_BASE_URL` constant in `src/services/ApiService.js`.

## Running in Production

For production deployment:
1. Build the application: `npm run build`
2. Serve the `dist` folder using a web server
3. Ensure your backend API is accessible from the production domain

## Troubleshooting

- **CORS errors**: Make sure your FastAPI backend is running and CORS is properly configured
- **API calls failing**: Check that the backend is running on port 8000
- **Components not updating**: Ensure your backend supports the expected API endpoints

## Technologies Used

- React 18
- React Router DOM for navigation
- Tailwind CSS for styling
- Vite as the build tool
- Axios-like fetch API for HTTP requests