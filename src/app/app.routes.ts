import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DepartmentListComponent } from './features/department/department-list/department-list.component';
import { EmployeeListComponent } from './features/employee/employee-list/employee-list.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'departments', component: DepartmentListComponent, canActivate: [authGuard] },
  { path: 'employees', component: EmployeeListComponent, canActivate: [authGuard] },
  // TODO: Add routes for other modules
  { path: 'designations', redirectTo: '/dashboard' }, // Placeholder
  { path: 'branches', redirectTo: '/dashboard' }, // Placeholder
  { path: 'roles', redirectTo: '/dashboard' }, // Placeholder
  { path: 'attendance', redirectTo: '/dashboard' }, // Placeholder
  { path: 'leave-types', redirectTo: '/dashboard' }, // Placeholder
  { path: '**', redirectTo: '/dashboard' }
];