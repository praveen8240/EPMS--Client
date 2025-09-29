import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DepartmentListComponent } from './features/department/department-list/department-list.component';
import { EmployeeListComponent } from './features/employee/employee-list/employee-list.component';
import { authGuard } from './core/guards/auth.guard';
import { DesignationListComponent } from './features/designation/designation-list/designation-list.component';
import { BranchListComponent } from './features/branch/branch.component';
import { RoleListComponent } from './features/role/role.component';
import { AttendanceListComponent } from './features/attendance/attendance.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'departments', component: DepartmentListComponent, canActivate: [authGuard] },
  { path: 'employees', component: EmployeeListComponent, canActivate: [authGuard] },

  { path: 'designations', component: DesignationListComponent, canActivate: [authGuard]  }, // Placeholder
  { path: 'branches',component: BranchListComponent, canActivate: [authGuard] }, // Placeholder
  { path: 'roles',component: RoleListComponent, canActivate: [authGuard] }, // Placeholder
  { path: 'attendance', component: AttendanceListComponent, canActivate: [authGuard]}, // Placeholder
  { path: 'leave-types', redirectTo: '/dashboard' }, // Placeholder
  { path: '**', redirectTo: '/dashboard' }
];