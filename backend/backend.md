# Karim Business API

A FastAPI backend for managing products and suppliers with email notification functionality.

## Tech Stack

| Technology       | Purpose            |
| ---------------- | ------------------ |
| **FastAPI**      | Web framework      |
| **Tortoise ORM** | Async database ORM |
| **PostgreSQL**   | Database           |
| **Pydantic**     | Data validation    |
| **FastAPI-Mail** | Email sending      |
| **Uvicorn**      | ASGI server        |

---

## Project Structure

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

## Setup

### 1. Create Virtual Environment

```bash
python -m venv venv
```

### 2. Activate Virtual Environment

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

### 3. Install Dependencies

```bash
pip install fastapi uvicorn tortoise-orm asyncpg python-dotenv fastapi-mail
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgres://username:password@localhost:5432/database_name
EMAIL=your_mailtrap_username
PASS=your_mailtrap_password
```

### 5. Setup PostgreSQL Database

Create a database in PostgreSQL (via pgAdmin or command line):

```sql
CREATE DATABASE your_database_name;
```

### 6. Run the Server

```bash
uvicorn app:app --reload
```

The API will be available at: `http://127.0.0.1:8000`

---

## API Documentation

Once the server is running, access the interactive API docs:

- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc

---

## API Endpoints

### Root

| Method | Endpoint | Description     |
| ------ | -------- | --------------- |
| GET    | `/`      | Welcome message |

### Suppliers

| Method | Endpoint                  | Description             |
| ------ | ------------------------- | ----------------------- |
| POST   | `/supplier`               | Create a new supplier   |
| GET    | `/supplier`               | Get all suppliers       |
| GET    | `/supplier/{supplier_id}` | Get a specific supplier |
| PUT    | `/supplier/{supplier_id}` | Update a supplier       |
| DELETE | `/supplier/{supplier_id}` | Delete a supplier       |

#### Supplier Schema

```json
{
  "name": "string",
  "company": "string",
  "email": "string",
  "phone": "string"
}
```

### Products

| Method | Endpoint                 | Description                           |
| ------ | ------------------------ | ------------------------------------- |
| POST   | `/product/{supplier_id}` | Create a product linked to a supplier |
| GET    | `/product`               | Get all products                      |
| GET    | `/product/{product_id}`  | Get a specific product                |
| PUT    | `/product/{product_id}`  | Update a product                      |
| DELETE | `/product/{product_id}`  | Delete a product                      |

#### Product Schema

```json
{
  "name": "string",
  "quantity_in_stock": 0,
  "quantity_sold": 0,
  "unit_price": 0.0
}
```

### Email

| Method | Endpoint              | Description                             |
| ------ | --------------------- | --------------------------------------- |
| POST   | `/email/{product_id}` | Send email to the supplier of a product |

#### Email Schema

```json
{
  "subject": "string",
  "message": "string"
}
```

---

## Database Models

### Supplier

| Field   | Type        | Description        |
| ------- | ----------- | ------------------ |
| id      | Integer     | Primary key (auto) |
| name    | String(20)  | Supplier name      |
| company | String(20)  | Company name       |
| email   | String(100) | Email address      |
| phone   | String(15)  | Phone number       |

### Products

| Field             | Type         | Description           |
| ----------------- | ------------ | --------------------- |
| id                | Integer      | Primary key (auto)    |
| name              | String(30)   | Product name          |
| quantity_in_stock | Integer      | Stock quantity        |
| quantity_sold     | Integer      | Sold quantity         |
| unit_price        | Decimal(8,2) | Price per unit        |
| supplied_by       | ForeignKey   | Reference to Supplier |

---

## CORS Configuration

The API is configured to accept requests from:

- `http://localhost:3000` (Create React App)
- `http://localhost:5173` (Vite)

To add more origins, modify the `allow_origins` list in `app.py`.

---

## Email Configuration

The app uses **Mailtrap** for email testing. To send real emails, update the `ConnectionConfig` in `app.py`:

### For Gmail:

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

## Example Requests

### Create a Supplier

```bash
curl -X POST "http://127.0.0.1:8000/supplier" \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "company": "ABC Corp", "email": "john@test.com", "phone": "123456789"}'
```

### Create a Product

```bash
curl -X POST "http://127.0.0.1:8000/product/1" \
  -H "Content-Type: application/json" \
  -d '{"name": "Phone", "quantity_in_stock": 100, "quantity_sold": 0, "unit_price": 599.99}'
```

### Send Email to Supplier

```bash
curl -X POST "http://127.0.0.1:8000/email/1" \
  -H "Content-Type: application/json" \
  -d '{"subject": "Order Update", "message": "We need more stock!"}'
```

---

## License

MIT
