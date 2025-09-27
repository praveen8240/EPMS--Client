import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DesignationService } from '../designation.service';
import { Designation, CreateDesignationRequest, UpdateDesignationRequest } from '../../../core/models/designation.model';

export interface DesignationDialogData {
  designation: Designation | null;
}

@Component({
  selector: 'app-designation-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './designation-form.component.html',
  styleUrls: ['./designation-form.component.scss']
})
export class DesignationFormComponent implements OnInit {
  designationForm: FormGroup;
  loading = signal(false);
  isEdit: boolean;

  constructor(
    private fb: FormBuilder,
    private designationService: DesignationService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<DesignationFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DesignationDialogData
  ) {
    this.isEdit = !!data.designation;
    this.designationForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.designation) {
      this.designationForm.patchValue({
        designationName: this.data.designation.designationName,
        designationCode: this.data.designation.designationCode,
        level: this.data.designation.level
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      designationName: ['', [Validators.required, Validators.minLength(2)]],
      designationCode: ['', [Validators.required, Validators.minLength(2)]],
      level: [0, [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit(): void {
    if (this.designationForm.valid) {
      this.loading.set(true);
      const formData = this.designationForm.value;

      if (this.isEdit) {
        const updateData: UpdateDesignationRequest = formData;
        const designationId = this.data?.designation?.designationId;
        if (!designationId) {
          this.loading.set(false);
          this.snackBar.open('Error: Designation ID is missing', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Designation ID is undefined:', this.data);
          return;
        }
        this.designationService.update(designationId, updateData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Designation updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error updating designation', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating designation:', error);
          }
        });
      } else {
        const createData: CreateDesignationRequest = formData;
        this.designationService.create(createData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Designation created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error creating designation', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating designation:', error);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}