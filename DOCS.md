# Inventory Management System - Full Documentation

This is a full-stack application combining a React frontend with a FastAPI backend for managing products and suppliers.

## Table of Contents
- [Frontend Documentation](#frontend-documentation)
- [Backend Documentation](#backend-documentation)

---

## Frontend Documentation

### Features

- **Supplier Management**: Add, edit, delete, and view suppliers
- **Product Management**: Add, edit, delete, and view products with supplier associations
- **Email Notifications**: Send emails to suppliers about products
- **Dashboard Statistics**: Real-time display of total products, suppliers, and inventory value
- **Responsive Design**: Works well on desktop and mobile devices
- **Form Validation**: Client-side validation for all forms

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- FastAPI backend running on port 8000 (see backend documentation)

### Setup Instructions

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

### CORS Configuration

The FastAPI backend is configured to allow requests from:
- `http://localhost:3000` (standard React dev server)
- `http://localhost:5173` (Vite dev server)

This enables seamless communication between the frontend and backend during development.

### API Integration

The frontend communicates with the FastAPI backend through the following endpoints:

#### Supplier Endpoints
- `GET /supplier` - Get all suppliers
- `GET /supplier/{id}` - Get a specific supplier
- `POST /supplier` - Create a new supplier
- `PUT /supplier/{id}` - Update a supplier
- `DELETE /supplier/{id}` - Delete a supplier

#### Product Endpoints
- `GET /product` - Get all products
- `GET /product/{id}` - Get a specific product
- `POST /product/{supplier_id}` - Create a new product for a supplier
- `PUT /product/{id}` - Update a product
- `DELETE /product/{id}` - Delete a product

#### Email Endpoint
- `POST /email/{product_id}` - Send an email to the supplier of a product

### Project Structure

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

### Environment Configuration

The application is configured to connect to the backend at `http://localhost:8000`. If you need to change this, update the `API_BASE_URL` constant in `src/services/ApiService.js`.

### Running in Production

For production deployment:
1. Build the application: `npm run build`
2. Serve the `dist` folder using a web server
3. Ensure your backend API is accessible from the production domain

### Troubleshooting

- **CORS errors**: Make sure your FastAPI backend is running and CORS is properly configured
- **API calls failing**: Check that the backend is running on port 8000
- **Components not updating**: Ensure your backend supports the expected API endpoints

### Technologies Used

- React 18
- React Router DOM for navigation
- Tailwind CSS for styling
- Vite as the build tool
- Axios-like fetch API for HTTP requests

---

## Backend Documentation

# Karim Business API

A FastAPI backend for managing products and suppliers with email notification functionality.

### Tech Stack

| Technology       | Purpose            |
| ---------------- | ------------------ |
| **FastAPI**      | Web framework      |
| **Tortoise ORM** | Async database ORM |
| **PostgreSQL**   | Database           |
| **Pydantic**     | Data validation    |
| **FastAPI-Mail** | Email sending      |
| **Uvicorn**      | ASGI server        |

---

### Project Structure

```
React-Fastapi/
├── app.py          # Main FastAPI application
├── models.py       # Database models (Tortoise ORM)
├── .env            # Environment variables (not in git)
├── .gitignore      # Git ignore file
├── venv/           # Virtual environment
└── backend.md      # This file
```

---

### Setup

#### 1. Create Virtual Environment

```bash
python -m venv venv
```

#### 2. Activate Virtual Environment

**Windows (Git Bash):**

```bash
source venv/Scripts/activate
```

**Windows (Command Prompt):**

```bash
venv\Scripts\activate
```

**macOS/Linux:**

```bash
source venv/bin/activate
```

#### 3. Install Dependencies

```bash
pip install fastapi uvicorn tortoise-orm asyncpg python-dotenv fastapi-mail
```

#### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgres://username:password@localhost:5430/database_name
EMAIL=your_mailtrap_username
PASS=your_mailtrap_password
```

#### 5. Setup PostgreSQL Database

Create a database in PostgreSQL (via pgAdmin or command line):

```sql
CREATE DATABASE your_database_name;
```

#### 6. Run the Server

```bash
uvicorn app:app --reload
```

The API will be available at: `http://127.0.0.1:8000`

---

### API Documentation

Once the server is running, access the interactive API docs:

- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc

---

### API Endpoints

#### Root

| Method | Endpoint | Description     |
| ------ | -------- | --------------- |
| GET    | `/`      | Welcome message |

#### Suppliers

| Method | Endpoint                  | Description             |
| ------ | ------------------------- | ----------------------- |
| POST   | `/supplier`               | Create a new supplier   |
| GET    | `/supplier`               | Get all suppliers       |
| GET    | `/supplier/{supplier_id}` | Get a specific supplier |
| PUT    | `/supplier/{supplier_id}` | Update a supplier       |
| DELETE | `/supplier/{supplier_id}` | Delete a supplier       |

##### Supplier Schema

```json
{
  "name": "string",
  "company": "string",
  "email": "string",
  "phone": "string"
}
```

#### Products

| Method | Endpoint                 | Description                           |
| ------ | ------------------------ | ------------------------------------- |
| POST   | `/product/{supplier_id}` | Create a product linked to a supplier |
| GET    | `/product`               | Get all products                      |
| GET    | `/product/{product_id}`  | Get a specific product                |
| PUT    | `/product/{product_id}`  | Update a product                      |
| DELETE | `/product/{product_id}`  | Delete a product                      |

##### Product Schema

```json
{
  "name": "string",
  "quantity_in_stock": 0,
  "quantity_sold": 0,
  "unit_price": 0.0
}
```

#### Email

| Method | Endpoint              | Description                             |
| ------ | --------------------- | --------------------------------------- |
| POST   | `/email/{product_id}` | Send email to the supplier of a product |

##### Email Schema

```json
{
  "subject": "string",
  "message": "string"
}
```

---

### Database Models

#### Supplier

| Field   | Type        | Description        |
| ------- | ----------- | ------------------ |
| id      | Integer     | Primary key (auto) |
| name    | String(20)  | Supplier name      |
| company | String(20)  | Company name       |
| email   | String(100) | Email address      |
| phone   | String(15)  | Phone number       |

#### Products

| Field             | Type         | Description           |
| ----------------- | ------------ | --------------------- |
| id                | Integer      | Primary key (auto)    |
| name              | String(30)   | Product name          |
| quantity_in_stock | Integer      | Stock quantity        |
| quantity_sold     | Integer      | Sold quantity         |
| unit_price        | Decimal(8,2) | Price per unit        |
| supplied_by       | ForeignKey   | Reference to Supplier |

---

### CORS Configuration

The API is configured to accept requests from:

- `http://localhost:3000` (Create React App)
- `http://localhost:5173` (Vite)

To add more origins, modify the `allow_origins` list in `app.py`.

---

### Email Configuration

The app uses **Mailtrap** for email testing. To send real emails, update the `ConnectionConfig` in `app.py`:

#### For Gmail:

```python
conf = ConnectionConfig(
    MAIL_USERNAME = os.getenv("EMAIL"),
    MAIL_PASSWORD = os.getenv("PASS"),  # Use App Password
    MAIL_FROM = os.getenv("EMAIL"),
    MAIL_PORT = 465,
    MAIL_SERVER = "smtp.gmail.com",
    MAIL_STARTTLS = False,
    MAIL_SSL_TLS = True,
    USE_CREDENTIALS = True,
    VALIDATE_CERTS = True
)
```

---

### Example Requests

#### Create a Supplier

```bash
curl -X POST "http://127.0.0.1:8000/supplier" \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "company": "ABC Corp", "email": "john@test.com", "phone": "123456789"}'
```

#### Create a Product

```bash
curl -X POST "http://127.0.0.1:8000/product/1" \
  -H "Content-Type: application/json" \
  -d '{"name": "Phone", "quantity_in_stock": 100, "quantity_sold": 0, "unit_price": 599.99}'
```

#### Send Email to Supplier

```bash
curl -X POST "http://127.0.0.1:8000/email/1" \
  -H "Content-Type: application/json" \
  -d '{"subject": "Order Update", "message": "We need more stock!"}'
```

---

### License

MIT