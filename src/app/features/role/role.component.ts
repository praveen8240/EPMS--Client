import { Component, OnInit, signal, Inject, Injectable } from '@angular/core';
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
export interface Role {
  id?: number;
  name: string;
}

export interface CreateRoleRequest {
  name: string;
}

// --- Service Logic ---
@Injectable({
  providedIn: 'root'
})
class RoleService {
  private readonly API_URL = `${environment.apiUrl}/roles`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Role[]> {
    return this.http.get<Role[]>(this.API_URL);
  }

  getById(id: number): Observable<Role> {
    return this.http.get<Role>(`${this.API_URL}/${id}`);
  }

  create(role: CreateRoleRequest): Observable<Role> {
    return this.http.post<Role>(this.API_URL, role);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}

// --- Form Component (Dialog) ---
export interface RoleDialogData {
  role: Role | null;
}

@Component({
  selector: 'app-role-form',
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
      <h2 mat-dialog-title>Create Role</h2>
    </div>

    <form [formGroup]="roleForm" (ngSubmit)="onSubmit()">
      <div mat-dialog-content>
        <mat-form-field class="full-width">
          <mat-label>Role Name</mat-label>
          <input matInput formControlName="name" required>
          <mat-error *ngIf="roleForm.get('name')?.hasError('required')">
            Role name is required
          </mat-error>
          <mat-error *ngIf="roleForm.get('name')?.hasError('minlength')">
            Role name must be at least 2 characters
          </mat-error>
        </mat-form-field>
      </div>

      <div mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button 
          mat-raised-button 
          color="primary" 
          type="submit" 
          [disabled]="!roleForm.valid || loading()">
          <span *ngIf="!loading()">Create</span>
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
class RoleFormComponent implements OnInit {
  roleForm: FormGroup;
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<RoleFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: RoleDialogData
  ) {
    this.roleForm = this.createForm();
  }

  ngOnInit(): void {}

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  onSubmit(): void {
    if (this.roleForm.valid) {
      this.loading.set(true);
      const createData: CreateRoleRequest = this.roleForm.value;
      this.roleService.create(createData).subscribe({
        next: () => {
          this.loading.set(false);
          this.snackBar.open('Role created successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.loading.set(false);
          const message = error.status === 409 ? 'Role name already exists' : 'Error creating role';
          this.snackBar.open(message, 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error creating role:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}

// --- List Component ---
@Component({
  selector: 'app-role-list',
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
        <mat-card-title>Roles</mat-card-title>
        <div class="spacer"></div>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          Add Role
        </button>
      </mat-card-header>

      <mat-card-content>
        <div *ngIf="loading()" class="loading-container">
          <mat-spinner></mat-spinner>
        </div>

        <div *ngIf="!loading()">
          <table mat-table [dataSource]="roles()" class="full-width">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let role">{{ role.name }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let role">
                <button mat-icon-button (click)="deleteRole(role)" color="warn">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div *ngIf="roles().length === 0" class="text-center mt-16">
            <p>No roles found. Create your first role!</p>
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
export class RoleListComponent implements OnInit {
  roles = signal<Role[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['name', 'actions'];

  constructor(
    private roleService: RoleService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.loading.set(true);
    this.roleService.getAll().subscribe({
      next: (roles) => {
        this.roles.set(roles);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.snackBar.open('Error loading roles', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading roles:', error);
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(RoleFormComponent, {
      width: '500px',
      data: { role: null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadRoles();
      }
    });
  }

  deleteRole(role: Role): void {
    if (confirm(`Are you sure you want to delete ${role.name}?`)) {
      this.roleService.delete(role.id!).subscribe({
        next: () => {
          this.loadRoles();
          this.snackBar.open('Role deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          this.snackBar.open('Error deleting role', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting role:', error);
        }
      });
    }
  }
}