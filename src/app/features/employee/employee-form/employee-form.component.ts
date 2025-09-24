import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { EmployeeService } from '../employee.service';
import { DepartmentService } from '../../department/department.service';
import { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from '../../../core/models/employee.model';
import { Department } from '../../../core/models/department.model';

export interface EmployeeDialogData {
  employee: Employee | null;
}

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  employeeForm: FormGroup;
  loading = signal(false);
  isEdit: boolean;
  departments = signal<Department[]>([]);
  designations = signal<any[]>([]);
  branches = signal<any[]>([]);

  statusOptions = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'Inactive' },
    { value: 'PENDING', label: 'Pending' }
  ];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<EmployeeFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmployeeDialogData
  ) {
    this.isEdit = !!data.employee;
    this.employeeForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadDepartments();
    // TODO: Load designations and branches
    
    if (this.isEdit && this.data.employee) {
      this.employeeForm.patchValue({
        username: this.data.employee.username,
        employeeCode: this.data.employee.employeeCode,
        firstName: this.data.employee.firstName,
        lastName: this.data.employee.lastName,
        email: this.data.employee.email,
        phone: this.data.employee.phone,
        dateOfBirth: new Date(this.data.employee.dateOfBirth),
        status: this.data.employee.status,
        departmentId: this.data.employee.departmentId,
        designationId: this.data.employee.designationId,
        branchId: this.data.employee.branchId
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      employeeCode: ['', [Validators.required]],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      password: [this.isEdit ? '' : '', this.isEdit ? [] : [Validators.required, Validators.minLength(6)]],
      dateOfBirth: ['', [Validators.required]],
      status: ['ACTIVE', [Validators.required]],
      departmentId: ['', [Validators.required]],
      designationId: ['', [Validators.required]],
      branchId: ['', [Validators.required]]
    });
  }

  private loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (departments) => {
        this.departments.set(departments);
      },
      error: (error) => {
        console.error('Error loading departments:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      this.loading.set(true);
      
      const formData = { ...this.employeeForm.value };
      
      // Format date
      if (formData.dateOfBirth) {
        formData.dateOfBirth = formData.dateOfBirth.toISOString().split('T')[0];
      }
      
      if (this.isEdit) {
        // Remove password if empty for update
        if (!formData.password) {
          delete formData.password;
        }
        
        const updateData: UpdateEmployeeRequest = formData;
        this.employeeService.update(this.data.employee!.employeeId!, updateData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Employee updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error updating employee', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating employee:', error);
          }
        });
      } else {
        const createData: CreateEmployeeRequest = formData;
        this.employeeService.create(createData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Employee created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error creating employee', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating employee:', error);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}