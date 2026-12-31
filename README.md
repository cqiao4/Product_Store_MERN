# Product Store (MERN)

A full-stack product store built with MongoDB, Express, React and Node.js. You can add, view, edit and delete products, each with a name, price and image.

## Tech stack

- **Frontend:** React, Vite, Chakra UI v2, Zustand, React Router
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas

## Getting started

### Prerequisites

- Node.js
- A MongoDB connection string (for example, from MongoDB Atlas)

### Setup

1. Install dependencies for the backend (project root) and the frontend:

   ```bash
   npm install
   cd frontend && npm install
   ```

2. Create a `.env` file in the project root:

   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5001
   ```

3. Start the backend from the project root:

   ```bash
   npm run dev
   ```

4. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm run dev
   ```

5. Open http://localhost:5173.

The backend runs on port 5001. Vite forwards requests starting with `/api` to it. Port 5000 is avoided because the AirPlay Receiver uses it on macOS.

## API

| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| GET    | `/api/products`     | Get all products   |
| POST   | `/api/products`     | Create a product   |
| PUT    | `/api/products/:id` | Update a product   |
| DELETE | `/api/products/:id` | Delete a product   |

## Project structure

```
backend/
  config/       MongoDB connection
  controllers/  Route handlers
  models/       Mongoose schemas
  routes/       Express routes
  server.js     Entry point
frontend/
  src/
    components/ Navbar, ProductCard
    pages/      HomePage, CreatePage
    store/      Zustand product store
```
