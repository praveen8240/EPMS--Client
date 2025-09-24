# Employee Management System (EPMS) - Angular Frontend

A comprehensive Angular 20 application for managing employees, departments, designations, branches, roles, attendance, and leave types.

## Features

- **Authentication**: JWT-based authentication with Bearer tokens
- **Dashboard**: Overview with navigation to all modules
- **Department Management**: CRUD operations with parent-child relationships
- **Employee Management**: Complete employee lifecycle management
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Material Design**: Clean, professional UI using Angular Material
- **Form Validation**: Comprehensive client-side validation
- **Error Handling**: User-friendly error messages and loading states

## Tech Stack

- Angular 20 (Standalone Components)
- Angular Material
- TypeScript
- SCSS
- RxJS
- Angular Signals

## Prerequisites

- Node.js 22.19.0+
- npm 10.9.3+

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

## Backend Setup

Ensure your backend API is running on `http://localhost:8080/api` with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee

## Project Structure

```
src/app/
├── core/
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── interceptors/
│   │   └── auth.interceptor.ts
│   ├── models/
│   │   ├── department.model.ts
│   │   ├── employee.model.ts
│   │   └── auth.model.ts
│   └── services/
│       └── auth.service.ts
├── features/
│   ├── auth/
│   │   └── login/
│   ├── dashboard/
│   ├── department/
│   │   ├── department-list/
│   │   ├── department-form/
│   │   └── department.service.ts
│   └── employee/
│       ├── employee-list/
│       ├── employee-form/
│       └── employee.service.ts
├── app.component.ts
├── app.routes.ts
└── main.ts
```

## Default Login

Use the following credentials to test the login (configure in your backend):
- Username: admin
- Password: admin123

## Development

- Run `npm start` for dev server
- Run `npm run build` for production build
- Navigate to `http://localhost:4200/`

## Features Implemented

### ✅ Completed
- Authentication with JWT tokens
- Dashboard with navigation
- Department management (CRUD)
- Employee management (CRUD)
- Responsive design
- Form validation
- Error handling
- Loading states

### 🔄 In Progress / TODO
- Designation management
- Branch management  
- Role management
- Attendance management
- Leave type management
- Advanced filtering and sorting
- Pagination
- User profile management

## API Integration

The application integrates with a RESTful backend API. All API calls include proper error handling and loading states. Bearer tokens are automatically attached to authenticated requests via HTTP interceptors.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.