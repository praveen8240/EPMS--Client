import { Component, OnInit, signal, Inject ,Injectable} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { environment } from '../../../environments/environment';

// --- Model Interfaces ---
export interface Branch {
  branchId?: number;
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
}

export interface CreateBranchRequest {
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
}

export interface UpdateBranchRequest {
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
}

// --- Service Logic ---
@Injectable({
  providedIn: 'root'
})
class BranchService {
  private readonly API_URL = `${environment.apiUrl}/branches`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Branch[]> {
    return this.http.get<Branch[]>(this.API_URL);
  }

  getById(id: number): Observable<Branch> {
    return this.http.get<Branch>(`${this.API_URL}/${id}`);
  }

  create(branch: CreateBranchRequest): Observable<Branch> {
    return this.http.post<Branch>(this.API_URL, branch);
  }

  update(id: number, branch: UpdateBranchRequest): Observable<Branch> {
    return this.http.put<Branch>(`${this.API_URL}/${id}`, branch);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}

// --- Form Component (Dialog) ---
export interface BranchDialogData {
  branch: Branch | null;
}

@Component({
  selector: 'app-branch-form',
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
  template: `
    <div class="dialog-header">
      <h2 mat-dialog-title>{{ isEdit ? 'Edit Branch' : 'Create Branch' }}</h2>
    </div>

    <form [formGroup]="branchForm" (ngSubmit)="onSubmit()">
      <div mat-dialog-content>
        <mat-form-field class="full-width">
          <mat-label>Branch Name</mat-label>
          <input matInput formControlName="branchName" required>
          <mat-error *ngIf="branchForm.get('branchName')?.hasError('required')">
            Branch name is required
          </mat-error>
          <mat-error *ngIf="branchForm.get('branchName')?.hasError('minlength')">
            Branch name must be at least 2 characters
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Branch Code</mat-label>
          <input matInput formControlName="branchCode" required>
          <mat-error *ngIf="branchForm.get('branchCode')?.hasError('required')">
            Branch code is required
          </mat-error>
          <mat-error *ngIf="branchForm.get('branchCode')?.hasError('minlength')">
            Branch code must be at least 2 characters
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>City</mat-label>
          <input matInput formControlName="city" required>
          <mat-error *ngIf="branchForm.get('city')?.hasError('required')">
            City is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>State</mat-label>
          <input matInput formControlName="state" required>
          <mat-error *ngIf="branchForm.get('state')?.hasError('required')">
            State is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Country</mat-label>
          <input matInput formControlName="country" required>
          <mat-error *ngIf="branchForm.get('country')?.hasError('required')">
            Country is required
          </mat-error>
        </mat-form-field>
      </div>

      <div mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button 
          mat-raised-button 
          color="primary" 
          type="submit" 
          [disabled]="!branchForm.valid || loading()">
          <span *ngIf="!loading()">{{ isEdit ? 'Update' : 'Create' }}</span>
          <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
        </button>
      </div>
    </form>
  `,
  styles: `
    .full-width {
      width: 100%;
    }
    .dialog-header {
      margin-bottom: 16px;
    }
  `
})
class BranchFormComponent implements OnInit {
  branchForm: FormGroup;
  loading = signal(false);
  isEdit: boolean;

  constructor(
    private fb: FormBuilder,
    private branchService: BranchService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<BranchFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BranchDialogData
  ) {
    this.isEdit = !!data.branch;
    this.branchForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.branch) {
      this.branchForm.patchValue({
        branchName: this.data.branch.branchName,
        branchCode: this.data.branch.branchCode,
        city: this.data.branch.city,
        state: this.data.branch.state,
        country: this.data.branch.country
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      branchName: ['', [Validators.required, Validators.minLength(2)]],
      branchCode: ['', [Validators.required, Validators.minLength(2)]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      country: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.branchForm.valid) {
      this.loading.set(true);
      const formData = this.branchForm.value;

      if (this.isEdit) {
        const updateData: UpdateBranchRequest = formData;
        const branchId = this.data?.branch?.branchId;
        if (!branchId) {
          this.loading.set(false);
          this.snackBar.open('Error: Branch ID is missing', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Branch ID is undefined:', this.data);
          return;
        }
        this.branchService.update(branchId, updateData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Branch updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error updating branch', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating branch:', error);
          }
        });
      } else {
        const createData: CreateBranchRequest = formData;
        this.branchService.create(createData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Branch created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error creating branch', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating branch:', error);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}

// --- List Component ---
@Component({
  selector: 'app-branch-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatCardModule,
    HttpClientModule
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Branches</mat-card-title>
        <div class="spacer"></div>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          Add Branch
        </button>
      </mat-card-header>

      <mat-card-content>
        <div *ngIf="loading()" class="loading-container">
          <mat-spinner></mat-spinner>
        </div>

        <div *ngIf="!loading()">
          <table mat-table [dataSource]="branches()" class="full-width">
            <ng-container matColumnDef="branchName">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let branch">{{ branch.branchName }}</td>
            </ng-container>

            <ng-container matColumnDef="branchCode">
              <th mat-header-cell *matHeaderCellDef>Code</th>
              <td mat-cell *matCellDef="let branch">{{ branch.branchCode }}</td>
            </ng-container>

            <ng-container matColumnDef="city">
              <th mat-header-cell *matHeaderCellDef>City</th>
              <td mat-cell *matCellDef="let branch">{{ branch.city }}</td>
            </ng-container>

            <ng-container matColumnDef="state">
              <th mat-header-cell *matHeaderCellDef>State</th>
              <td mat-cell *matCellDef="let branch">{{ branch.state }}</td>
            </ng-container>

            <ng-container matColumnDef="country">
              <th mat-header-cell *matHeaderCellDef>Country</th>
              <td mat-cell *matCellDef="let branch">{{ branch.country }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let branch">
                <button mat-icon-button (click)="openEditDialog(branch)" color="primary">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="deleteBranch(branch)" color="warn">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div *ngIf="branches().length === 0" class="text-center mt-16">
            <p>No branches found. Create your first branch!</p>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .full-width {
      width: 100%;
    }
    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }
    .text-center {
      text-align: center;
    }
    .mt-16 {
      margin-top: 16px;
    }
    .spacer {
      flex: 1 1 auto;
    }
  `
})
export class BranchListComponent implements OnInit {
  branches = signal<Branch[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['branchName', 'branchCode', 'city', 'state', 'country', 'actions'];

  constructor(
    private branchService: BranchService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadBranches();
  }

  loadBranches(): void {
    this.loading.set(true);
    this.branchService.getAll().subscribe({
      next: (branches) => {
        this.branches.set(branches);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.snackBar.open('Error loading branches', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading branches:', error);
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(BranchFormComponent, {
      width: '500px',
      data: { branch: null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadBranches();
      }
    });
  }

  openEditDialog(branch: Branch): void {
    const dialogRef = this.dialog.open(BranchFormComponent, {
      width: '500px',
      data: { branch }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadBranches();
      }
    });
  }

  deleteBranch(branch: Branch): void {
    if (confirm(`Are you sure you want to delete ${branch.branchName}?`)) {
      this.branchService.delete(branch.branchId!).subscribe({
        next: () => {
          this.loadBranches();
          this.snackBar.open('Branch deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          this.snackBar.open('Error deleting branch', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting branch:', error);
        }
      });
    }
  }
}