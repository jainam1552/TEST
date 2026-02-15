# React + Redux Application Assignment

A modern React application demonstrating Redux state management, authentication, API integration, and CRUD functionality.

## Features

- **State Management**: Redux Toolkit with properly structured store and async middleware
- **Authentication**: Login and Register pages with JWT token storage
- **Protected Routes**: Route protection for authenticated users only
- **Product List**: Fetches and displays products from DummyJSON API
- **CRUD Operations**: Full Create, Read, Update, Delete functionality
- **Modern UI**: Material-UI components with responsive design

## Tech Stack

- React 18
- Redux Toolkit
- React Router v6
- Material-UI (MUI)
- Axios
- Vite

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── api/
│   └── api.js              # API configuration and endpoints
├── components/
│   ├── Layout.jsx          # Main layout with navigation
│   └── ProtectedRoute.jsx  # Route protection component
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── Products.jsx        # Product list page
│   └── CRUD.jsx            # CRUD operations page
├── store/
│   ├── store.js            # Redux store configuration
│   ├── hooks.js            # Typed Redux hooks
│   └── slices/
│       ├── authSlice.js    # Authentication state
│       ├── productsSlice.js # Products state
│       └── crudSlice.js    # CRUD state
├── App.jsx                 # Main app component with routing
└── main.jsx                # Application entry point
```

## API Endpoints

The application uses the DummyJSON API:

- **Authentication**: `https://dummyjson.com/auth/login`
- **Products**: `https://dummyjson.com/products`
- **Users (CRUD)**: `https://dummyjson.com/users`

## Usage

### Authentication

1. Navigate to `/register` to create a new account
2. Or use `/login` to sign in with existing credentials
3. JWT token is stored in localStorage upon successful login
4. Protected routes require authentication

### Products Page

- Displays all products in a table format
- Shows total number of records
- Handles loading and error states

### CRUD Page

- View all records in a table
- Add new records using the "Add Record" button
- Edit existing records using the edit icon
- Delete records using the delete icon
- Total record count updates automatically

## Default Login Credentials

For testing, you can use DummyJSON test credentials:
- Username: `kminchelle`
- Password: `0lelplR`

