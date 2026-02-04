import React, { useState, useEffect } from 'react';
import ApiService from '../services/ApiService';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    quantity_in_stock: 0,
    quantity_sold: 0,
    unit_price: 0.00,
    supplied_by: ''
  });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState({ subject: '', message: '' });
  const [selectedProductId, setSelectedProductId] = useState(null);

  // Fetch products and suppliers on component mount
  useEffect(() => {
    fetchProducts();
    fetchSuppliers();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await ApiService.getAllProducts();
      setProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await ApiService.getAllSuppliers();
      setSuppliers(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.supplied_by) {
      newErrors.supplied_by = 'Supplier is required';
    }

    if (formData.quantity_in_stock < 0) {
      newErrors.quantity_in_stock = 'Quantity in stock cannot be negative';
    }

    if (formData.quantity_sold < 0) {
      newErrors.quantity_sold = 'Quantity sold cannot be negative';
    }

    if (formData.unit_price < 0) {
      newErrors.unit_price = 'Unit price cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('price') || name.includes('quantity') ? parseFloat(value) || 0 : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      if (editingId) {
        // Update existing product
        await ApiService.updateProduct(editingId, formData);
      } else {
        // Create new product - pass the selected supplier ID
        const supplierId = formData.supplied_by;
        await ApiService.createProduct(supplierId, formData);
      }

      // Reset form and refresh products
      setFormData({
        name: '',
        quantity_in_stock: 0,
        quantity_sold: 0,
        unit_price: 0.00,
        supplied_by: suppliers[0]?.id || ''
      });
      setErrors({});
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      quantity_in_stock: product.quantity_in_stock,
      quantity_sold: product.quantity_sold,
      unit_price: parseFloat(product.unit_price),
      supplied_by: product.supplied_by?.id || ''
    });
    setErrors({});
    setEditingId(product.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await ApiService.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleCancelEdit = () => {
    setFormData({
      name: '',
      quantity_in_stock: 0,
      quantity_sold: 0,
      unit_price: 0.00,
      supplied_by: suppliers[0]?.id || ''
    });
    setErrors({});
    setEditingId(null);
  };

  const openEmailModal = (productId) => {
    setSelectedProductId(productId);
    setShowEmailModal(true);
  };

  const closeEmailModal = () => {
    setShowEmailModal(false);
    setEmailData({ subject: '', message: '' });
    setSelectedProductId(null);
  };

  const handleSendEmail = async () => {
    if (!selectedProductId) return;

    if (!emailData.subject.trim() || !emailData.message.trim()) {
      setError('Subject and message are required');
      return;
    }

    try {
      await ApiService.sendEmail(selectedProductId, emailData);
      alert('Email sent successfully!');
      closeEmailModal();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="text-center p-4">Loading products...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Product Management</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Product Form */}
      <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          {editingId ? 'Edit Product' : 'Add New Product'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="supplied_by" className="block text-sm font-medium text-gray-700 mb-1">
              Supplier *
            </label>
            <select
              id="supplied_by"
              name="supplied_by"
              value={formData.supplied_by}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border ${errors.supplied_by ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
            >
              <option value="">Select a supplier</option>
              {suppliers.map(supplier => (
                <option key={supplier.id} value={supplier.id}>
                  {supplier.name} ({supplier.company})
                </option>
              ))}
            </select>
            {errors.supplied_by && <p className="mt-1 text-sm text-red-600">{errors.supplied_by}</p>}
          </div>

          <div>
            <label htmlFor="quantity_in_stock" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity in Stock *
            </label>
            <input
              type="number"
              id="quantity_in_stock"
              name="quantity_in_stock"
              value={formData.quantity_in_stock}
              onChange={handleInputChange}
              min="0"
              className={`w-full px-3 py-2 border ${errors.quantity_in_stock ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.quantity_in_stock && <p className="mt-1 text-sm text-red-600">{errors.quantity_in_stock}</p>}
          </div>

          <div>
            <label htmlFor="quantity_sold" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity Sold *
            </label>
            <input
              type="number"
              id="quantity_sold"
              name="quantity_sold"
              value={formData.quantity_sold}
              onChange={handleInputChange}
              min="0"
              className={`w-full px-3 py-2 border ${errors.quantity_sold ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.quantity_sold && <p className="mt-1 text-sm text-red-600">{errors.quantity_sold}</p>}
          </div>

          <div>
            <label htmlFor="unit_price" className="block text-sm font-medium text-gray-700 mb-1">
              Unit Price ($)*
            </label>
            <input
              type="number"
              id="unit_price"
              name="unit_price"
              value={formData.unit_price}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className={`w-full px-3 py-2 border ${errors.unit_price ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.unit_price && <p className="mt-1 text-sm text-red-600">{errors.unit_price}</p>}
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition duration-200"
          >
            {editingId ? 'Update Product' : 'Add Product'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition duration-200"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Products List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h3 className="text-xl font-semibold p-4 bg-gray-50 text-gray-700">All Products</h3>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sold</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.supplied_by?.name || 'N/A'} ({product.supplied_by?.company || 'N/A'})
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.quantity_in_stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.quantity_sold}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${parseFloat(product.unit_price).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => openEmailModal(product.id)}
                      className="text-green-600 hover:text-green-900 mr-3"
                    >
                      Send Email
                    </button>
                    <button
                      onClick={() => handleEdit(product)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {products.length === 0 && (
          <div className="text-center p-8 text-gray-500">
            No products found. Add a new product to get started.
          </div>
        )}
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Send Email to Supplier</h3>

            <div className="mb-4">
              <label htmlFor="emailSubject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject *
              </label>
              <input
                type="text"
                id="emailSubject"
                value={emailData.subject}
                onChange={(e) => setEmailData({...emailData, subject: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="emailMessage" className="block text-sm font-medium text-gray-700 mb-1">
                Message *
              </label>
              <textarea
                id="emailMessage"
                rows="4"
                value={emailData.message}
                onChange={(e) => setEmailData({...emailData, message: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={closeEmailModal}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSendEmail}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-200"
              >
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;