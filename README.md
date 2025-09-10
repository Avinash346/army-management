# Military Asset Management System - Frontend

## Overview
React frontend application for the Military Asset Management System with modern UI components, responsive design, and seamless API integration.

## Tech Stack
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Icon library

## Features
- Modern, responsive UI design
- Role-based dashboard and navigation
- Real-time data with React Query
- Form validation and error handling
- Secure authentication flow
- Mobile-friendly responsive design
- Smooth animations and transitions
- Military-themed color scheme

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Environment Setup
The frontend is configured to connect to the backend API at `http://localhost:5000/api`. Update the API base URL in the service files if needed.

## Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout with sidebar
│   └── ProtectedRoute.jsx
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication context
├── pages/              # Page components
│   ├── Dashboard.jsx   # Main dashboard
│   ├── Login.jsx       # Login page
│   ├── Purchases.jsx   # Purchase management
│   ├── Transfers.jsx   # Transfer management
│   └── Assignments.jsx # Assignment & expenditure management
├── services/           # API service layers
│   ├── authService.js
│   ├── dashboardService.js
│   ├── purchaseService.js
│   ├── transferService.js
│   └── assignmentService.js
└── App.jsx            # Main app component
```

## Key Features

### Authentication
- JWT-based authentication
- Role-based access control
- Secure login/logout flow
- Protected routes

### Dashboard
- Real-time metrics display
- Interactive charts and graphs
- Filtering by date, base, equipment type
- Recent activity feed
- Net movement breakdown modal

### Asset Management
- **Purchases**: Create, view, edit, delete purchase records
- **Transfers**: Manage inter-base asset transfers
- **Assignments**: Track asset assignments to personnel
- **Expenditures**: Record asset consumption and usage

### UI/UX Features
- Responsive design for all screen sizes
- Military-themed color palette
- Smooth hover effects and transitions
- Loading states and error handling
- Form validation with real-time feedback
- Modal dialogs for detailed views
- Search and filtering capabilities

## User Roles

### Admin
- Access to all bases and data
- Full CRUD operations
- System-wide dashboard view

### Base Commander
- Access to assigned base data
- Full CRUD operations for their base
- Base-specific dashboard

### Logistics Officer
- Access to assigned base data
- Limited delete permissions
- Focus on operational tasks

## Demo Credentials
- **Admin**: admin@military.gov / admin123
- **Base Commander**: commander@base1.mil / commander123
- **Logistics Officer**: officer@base1.mil / officer123

## Styling
The application uses Tailwind CSS with a custom military color palette:
- **Military Blue**: Primary brand colors
- **Olive Green**: Secondary military colors
- **Responsive Design**: Mobile-first approach
- **Custom Components**: Consistent design system

## API Integration
All API calls are handled through service layers with:
- Automatic token attachment
- Error handling and retry logic
- Loading states management
- Optimistic updates where appropriate

## Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Style
- Modern React with hooks
- Functional components
- Clean, readable code structure
- Consistent naming conventions
- Proper error boundaries
