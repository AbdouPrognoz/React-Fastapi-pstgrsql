// ApiService.js - Centralized API service for communicating with FastAPI backend
const API_BASE_URL = 'http://localhost:8000';

class ApiService {
  constructor() {
    // Set up default headers for all requests
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  // Helper method to handle API responses
  async handleResponse(response) {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  // Supplier API methods
  async getAllSuppliers() {
    const response = await fetch(`${API_BASE_URL}/supplier`, {
      method: 'GET',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  async getSupplierById(id) {
    const response = await fetch(`${API_BASE_URL}/supplier/${id}`, {
      method: 'GET',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  async createSupplier(supplierData) {
    const response = await fetch(`${API_BASE_URL}/supplier`, {
      method: 'POST',
      headers: this.defaultHeaders,
      body: JSON.stringify(supplierData),
    });
    return this.handleResponse(response);
  }

  async updateSupplier(id, supplierData) {
    const response = await fetch(`${API_BASE_URL}/supplier/${id}`, {
      method: 'PUT',
      headers: this.defaultHeaders,
      body: JSON.stringify(supplierData),
    });
    return this.handleResponse(response);
  }

  async deleteSupplier(id) {
    const response = await fetch(`${API_BASE_URL}/supplier/${id}`, {
      method: 'DELETE',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  // Product API methods
  async getAllProducts() {
    const response = await fetch(`${API_BASE_URL}/product`, {
      method: 'GET',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  async getProductById(id) {
    const response = await fetch(`${API_BASE_URL}/product/${id}`, {
      method: 'GET',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  async createProduct(supplierId, productData) {
    const response = await fetch(`${API_BASE_URL}/product/${supplierId}`, {
      method: 'POST',
      headers: this.defaultHeaders,
      body: JSON.stringify(productData),
    });
    return this.handleResponse(response);
  }

  async updateProduct(id, productData) {
    const response = await fetch(`${API_BASE_URL}/product/${id}`, {
      method: 'PUT',
      headers: this.defaultHeaders,
      body: JSON.stringify(productData),
    });
    return this.handleResponse(response);
  }

  async deleteProduct(id) {
    const response = await fetch(`${API_BASE_URL}/product/${id}`, {
      method: 'DELETE',
      headers: this.defaultHeaders,
    });
    return this.handleResponse(response);
  }

  // Email API method
  async sendEmail(productId, emailData) {
    const response = await fetch(`${API_BASE_URL}/email/${productId}`, {
      method: 'POST',
      headers: this.defaultHeaders,
      body: JSON.stringify(emailData),
    });
    return this.handleResponse(response);
  }
}

export default new ApiService();