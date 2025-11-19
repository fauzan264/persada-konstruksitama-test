# Persada Konstruksi Test – Product CRUD API
This project is a **live coding test** for PT. Persada Konstruksi.
It is a **simple REST API** that exposes **CRUD (Create, Read, Update, Delete)** operations for `Product` data using:

- **Node.js + Express**
- **TypeScript**
- **Prisma ORM** (MySQL)

---

## 1. Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **HTTP Framework**: Express
- **ORM**: Prisma (`@prisma/client`)
- **Database**: MySQL

---

## 2. Project Structure (Overview)

- `src/index.ts` – Express entry point (default port: `4000`)
- `src/routes/index.router.ts` – Main router
- `src/routes/product.router.ts` – Routing for the `Product` resource
- `src/controllers/product.controller.ts` – Controllers (HTTP handlers) for Product
- `src/services/product.service.ts` – Business logic & database access via Prisma
- `src/validations/product.validation.ts` – Request body validation using Yup
- `prisma/schema.prisma` – Database schema definition (Product model)

`Product` model in the database (Prisma):

- `id: string` (UUID, primary key)
- `name: string` (unique)
- `sku: string | null` (unique, optional)
- `description: string | null`
- `price: Decimal(10,2)`
- `createdAt: DateTime`
- `updatedAt: DateTime`
- `deletedAt: DateTime | null` (soft delete)

---

## 3. Environment Setup

### 3.1. Prerequisites

- Node.js installed
- A running MySQL instance

### 3.2. Environment Variables

Create a `.env` file in the project root with values similar to the following (adjust to your local environment):

```env
DATABASE_URL="mysql://user:password@localhost:3306/database_name"
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

- `DATABASE_URL` is used by Prisma as the connection string to MySQL.
- `CORS_ALLOWED_ORIGINS` is a comma-separated list of allowed frontend origins.

### 3.3. Database & Prisma Setup

1. Make sure the database defined in `DATABASE_URL` already exists in MySQL.
2. Generate the Prisma Client:

```bash
npm install
npm run prisma:generate
```

If you are using migrations, run (optional, depending on your setup):

```bash
npx prisma migrate dev
```

---

## 4. Running the Application

First, install dependencies:

```bash
npm install
```

### Development Mode

Run with `nodemon` + `ts-node`:

```bash
npm run dev
```

### Production Mode (after build)

```bash
npm run build
npm start
```

By default, the server runs at:

```text
http://localhost:4000
```

The main router is mounted with the following prefix:

```text
/api/products
```

---

## 5. Product Endpoint Documentation

All successful responses follow this general shape:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

If an exposed error occurs (for example, when a product is not found), the global error handler in `src/index.ts` will format the response. The default status code is `500` unless otherwise specified.

### 5.1. Get List of Products

- **Method**: `GET`
- **URL**: `/api/products`
- **Query Params**: -
- **Body**: -

**Response 200**:

```json
{
  "success": true,
  "message": "Successfully fetched list of product",
  "data": [
    {
      "id": "string",
      "name": "string",
      "sku": "string",
      "description": "string",
      "price": 10000
    }
  ]
}
```

Notes:
- The returned data is formatted to **snake_case** using `snakecase-keys`.
- The `deletedAt` field is omitted (soft delete).

### 5.2. Get Product by ID

- **Method**: `GET`
- **URL**: `/api/products/:id`
- **URL Params**:
  - `id` – `string` (Product UUID)

**Response 200**:

```json
{
  "success": true,
  "message": "Product details fetched successfully.",
  "data": {
    "id": "string",
    "name": "string",
    "sku": "string",
    "description": "string",
    "price": 10000
  }
}
```

**Error (Product not found)**:

```json
{
  "success": false,
  "message": "Product not found"
}
```

*(The status code is determined by the global error handler, defaulting to 500 if not overridden.)*

### 5.3. Create Product

- **Method**: `POST`
- **URL**: `/api/products`
- **Body** (JSON, validated by Yup `createProductSchema`):

```json
{
  "name": "string",          // required
  "sku": "string",           // required
  "description": "string",   // required
  "price": 10000              // required, number
}
```

**Response 201**:

```json
{
  "success": true,
  "message": "Product created successfully.",
  "data": {
    "id": "string",
    "name": "string",
    "sku": "string",
    "description": "string",
    "price": 10000
  }
}
```

### 5.4. Update Product

- **Method**: `PUT`
- **URL**: `/api/products/:id`
- **URL Params**:
  - `id` – `string` (Product UUID)
- **Body** (JSON, validated by Yup `updateProductSchema` – all fields optional):

```json
{
  "name": "string",        // optional
  "sku": "string",         // optional
  "description": "string", // optional
  "price": 10000            // optional, number
}
```

**Response 200**:

```json
{
  "success": true,
  "message": "Product updated successfully.",
  "data": {
    "id": "string",
    "name": "string",
    "sku": "string",
    "description": "string",
    "price": 10000
  }
}
```

If the product is not found, the service throws an error with the message `"Product not found"`.

### 5.5. Delete Product (Soft Delete)

- **Method**: `DELETE`
- **URL**: `/api/products/:id`
- **URL Params**:
  - `id` – `string` (Product UUID)

This endpoint performs a **soft delete** by setting the `deletedAt` field instead of physically removing the row from the database.

**Response 200**:

```json
{
  "success": true,
  "message": "Product deleted successfully."
}
```

---

## 6. Notes for Live Coding / Interview

- Endpoints are clearly separated into **router**, **controller**, and **service** layers.
- Request validation is handled by **Yup** through the `validateYup` middleware.
- Response data is normalized to **snake_case** at the service layer.
- Delete implementation uses **soft delete** (`deletedAt`), so data is preserved in the database.

You can use this `README` as a guide when explaining the architecture and endpoints during the live coding session for PT. Persada Konstruksi.
# persada-konstruksitama-test
