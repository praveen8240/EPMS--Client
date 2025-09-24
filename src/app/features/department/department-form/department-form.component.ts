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
import { DepartmentService } from '../department.service';
import { Department, CreateDepartmentRequest, UpdateDepartmentRequest } from '../../../core/models/department.model';

export interface DepartmentDialogData {
  department: Department | null;
  departments: Department[];
}

@Component({
  selector: 'app-department-form',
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
    MatProgressSpinnerModule
  ],
  templateUrl: './department-form.component.html',
  styleUrls: ['./department-form.component.scss']
})
export class DepartmentFormComponent implements OnInit {
  departmentForm: FormGroup;
  loading = signal(false);
  isEdit: boolean;

  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<DepartmentFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DepartmentDialogData
  ) {
    this.isEdit = !!data.department;
    this.departmentForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.department) {
      this.departmentForm.patchValue({
        departmentName: this.data.department.departmentName,
        departmentCode: this.data.department.departmentCode,
        description: this.data.department.description,
        parentDepartmentId: this.data.department.parentDepartmentId
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      departmentName: ['', [Validators.required, Validators.minLength(2)]],
      departmentCode: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required]],
      parentDepartmentId: [null]
    });
  }

  onSubmit(): void {
    if (this.departmentForm.valid) {
      this.loading.set(true);
      
      const formData = this.departmentForm.value;
      
      if (this.isEdit) {
  const updateData: UpdateDepartmentRequest = formData;
  console.log('this.data.department:', this.data.department); // Keep for debugging
  const departmentId = this.data?.department?.departmentId;
  if (!departmentId) {
    this.loading.set(false);
    this.snackBar.open('Error: Department ID is missing', 'Close', {
      duration: 3000,
      panelClass: ['error-snackbar']
    });
    console.error('Department ID is undefined:', this.data);
    return;
  }
  this.departmentService.update(departmentId, updateData).subscribe({
    next: () => {
      this.loading.set(false);
      this.snackBar.open('Department updated successfully', 'Close', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });
      this.dialogRef.close(true);
    },
    error: (error) => {
      this.loading.set(false);
      this.snackBar.open('Error updating department', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      console.error('Error updating department:', error);
    }
  });
}
      else {
        const createData: CreateDepartmentRequest = formData;
        this.departmentService.create(createData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Department created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error creating department', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating department:', error);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}