import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SupplierManagement from '../components/SupplierManagement';
import ProductManagement from '../components/ProductManagement';
import ApiService from '../services/ApiService';

const Layout = () => {
  const location = useLocation();

  // Navigation items
  const navItems = [
    { path: '/', label: 'Dashboard', exact: true },
    { path: '/suppliers', label: 'Suppliers' },
    { path: '/products', label: 'Products' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Inventory Management System</h1>
            </div>
            <nav className="ml-6 flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    (item.exact && location.pathname === item.path) ||
                    (!item.exact && location.pathname.startsWith(item.path))
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/suppliers" element={<SupplierManagement />} />
          <Route path="/products" element={<ProductManagement />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-8 border-t">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Inventory Management System &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalSuppliers: 0,
    totalValue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);

      // Fetch products and suppliers
      const [productsResponse, suppliersResponse] = await Promise.all([
        ApiService.getAllProducts(),
        ApiService.getAllSuppliers()
      ]);

      const products = productsResponse.data;
      const suppliers = suppliersResponse.data;

      // Calculate total value of all products
      const totalValue = products.reduce((sum, product) => {
        return sum + (parseFloat(product.unit_price) * product.quantity_in_stock);
      }, 0);

      setStats({
        totalProducts: products.length,
        totalSuppliers: suppliers.length,
        totalValue: totalValue
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Set default values in case of error
      setStats({
        totalProducts: 0,
        totalSuppliers: 0,
        totalValue: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Inventory Management System</h1>
          <p className="text-lg text-gray-600">Loading statistics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Inventory Management System</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Manage your suppliers and products efficiently. Track inventory levels, sales, and supplier relationships in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Supplier Management</h2>
          <p className="text-gray-600 mb-4">
            Manage your suppliers, their contact information, and business details.
            Keep track of who supplies what and maintain strong business relationships.
          </p>
          <Link
            to="/suppliers"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Manage Suppliers
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Product Management</h2>
          <p className="text-gray-600 mb-4">
            Track your products, inventory levels, pricing, and supplier relationships.
            Monitor sales and stock levels to optimize your inventory.
          </p>
          <Link
            to="/products"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition duration-200"
          >
            Manage Products
          </Link>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">{stats.totalProducts}</div>
            <div className="text-gray-600">Total Products</div>
          </div>
          <div className="border rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.totalSuppliers}</div>
            <div className="text-gray-600">Total Suppliers</div>
          </div>
          <div className="border rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">${stats.totalValue.toFixed(2)}</div>
            <div className="text-gray-600">Total Value</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <Router>
      <Layout />
    </Router>
  );
};

export default AppLayout;