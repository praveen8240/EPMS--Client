import { Component, OnInit, signal, Inject, Injectable } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { environment } from '../../../environments/environment';

// --- Color Palette for Styling ---
const primaryColor = '#6200ea';
const accentColor = '#03dac6';
const backgroundColor = '#f5f7fa';
const textColor = '#212121';
const cardBg = 'rgba(255, 255, 255, 0.1)';
const cardBorder = 'rgba(255, 255, 255, 0.2)';
const shadowColor = 'rgba(0, 0, 0, 0.2)';

// --- Model Interfaces ---
export interface AttendanceLog {
  attendanceId?: number;
  attendanceDate: string;
  checkInTime: string;
  checkOutTime?: string;
  hoursWorked?: number;
  attendanceStatus: string;
  employeeId: number;
  approvedById?: number;
}

export interface CreateAttendanceLogRequest {
  attendanceDate: string;
  checkInTime: string;
  checkOutTime?: string;
  hoursWorked?: number;
  attendanceStatus: string;
  employeeId: number;
  approvedById?: number;
}

export interface UpdateAttendanceLogRequest {
  attendanceDate: string;
  checkInTime: string;
  checkOutTime?: string;
  hoursWorked?: number;
  attendanceStatus: string;
  employeeId: number;
  approvedById?: number;
}

export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
}

// --- Service Logic ---
@Injectable({
  providedIn: 'root'
})
class AttendanceService {
  private readonly ATTENDANCE_API_URL = `${environment.apiUrl}/attendance-logs`;
  private readonly EMPLOYEE_API_URL = `${environment.apiUrl}/employees`;

  constructor(private http: HttpClient) {}

  getAllAttendanceLogs(): Observable<AttendanceLog[]> {
    return this.http.get<AttendanceLog[]>(this.ATTENDANCE_API_URL);
  }

  getAttendanceLogById(id: number): Observable<AttendanceLog> {
    return this.http.get<AttendanceLog>(`${this.ATTENDANCE_API_URL}/${id}`);
  }

  getAttendanceLogsByEmployee(employeeId: number): Observable<AttendanceLog[]> {
    return this.http.get<AttendanceLog[]>(`${this.ATTENDANCE_API_URL}/employee/${employeeId}`);
  }

  createAttendanceLog(log: CreateAttendanceLogRequest): Observable<AttendanceLog> {
    return this.http.post<AttendanceLog>(this.ATTENDANCE_API_URL, log);
  }

  updateAttendanceLog(id: number, log: UpdateAttendanceLogRequest): Observable<AttendanceLog> {
    return this.http.put<AttendanceLog>(`${this.ATTENDANCE_API_URL}/${id}`, log);
  }

  deleteAttendanceLog(id: number): Observable<void> {
    return this.http.delete<void>(`${this.ATTENDANCE_API_URL}/${id}`);
  }

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.EMPLOYEE_API_URL);
  }
}

// --- Form Component (Dialog) ---
export interface AttendanceDialogData {
  attendanceLog: AttendanceLog | null;
}

@Component({
  selector: 'app-attendance-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="dialog-header">
      <h2 mat-dialog-title>{{ isEdit ? 'Edit Attendance Log' : 'Create Attendance Log' }}</h2>
    </div>

    <form [formGroup]="attendanceForm" (ngSubmit)="onSubmit()">
      <div mat-dialog-content>
        <mat-form-field class="full-width">
          <mat-label>Attendance Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="attendanceDate" required>
          <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
          <mat-error *ngIf="attendanceForm.get('attendanceDate')?.hasError('required')">
            Attendance date is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Check-In Time</mat-label>
          <input matInput type="time" formControlName="checkInTime" required>
          <mat-error *ngIf="attendanceForm.get('checkInTime')?.hasError('required')">
            Check-in time is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Check-Out Time</mat-label>
          <input matInput type="time" formControlName="checkOutTime">
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Hours Worked</mat-label>
          <input matInput type="number" formControlName="hoursWorked" min="0">
          <mat-error *ngIf="attendanceForm.get('hoursWorked')?.hasError('min')">
            Hours worked must be non-negative
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Attendance Status</mat-label>
          <mat-select formControlName="attendanceStatus" required>
            <mat-option value="Present">Present</mat-option>
            <mat-option value="Absent">Absent</mat-option>
            <mat-option value="Leave">Leave</mat-option>
            <mat-option value="Half-Day">Half-Day</mat-option>
          </mat-select>
          <mat-error *ngIf="attendanceForm.get('attendanceStatus')?.hasError('required')">
            Attendance status is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Employee</mat-label>
          <mat-select formControlName="employeeId" required>
            <mat-option *ngFor="let employee of employees()" [value]="employee.employeeId">
              {{ employee.firstName }} {{ employee.lastName }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="attendanceForm.get('employeeId')?.hasError('required')">
            Employee is required
          </mat-error>
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Approved By</mat-label>
          <mat-select formControlName="approvedById">
            <mat-option [value]="null">None</mat-option>
            <mat-option *ngFor="let employee of employees()" [value]="employee.employeeId">
              {{ employee.firstName }} {{ employee.lastName }}
            </mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button 
          mat-raised-button 
          color="primary" 
          type="submit" 
          [disabled]="!attendanceForm.valid || loading()">
          <span *ngIf="!loading()">{{ isEdit ? 'Update' : 'Create' }}</span>
          <mat-spinner *ngIf="loading()" diameter="20"></mat-spinner>
        </button>
      </div>
    </form>
  `,
  styleUrls: ['./attendance.component.scss']
})
class AttendanceFormComponent implements OnInit {
  attendanceForm: FormGroup;
  loading = signal(false);
  isEdit: boolean;
  employees = signal<Employee[]>([]);

  constructor(
    private fb: FormBuilder,
    private attendanceService: AttendanceService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AttendanceFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AttendanceDialogData
  ) {
    this.isEdit = !!data.attendanceLog;
    this.attendanceForm = this.createForm();
  }

  ngOnInit(): void {
    this.attendanceService.getAllEmployees().subscribe({
      next: (employees) => this.employees.set(employees),
      error: (error) => {
        this.snackBar.open('Error loading employees', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading employees:', error);
      }
    });

    if (this.isEdit && this.data.attendanceLog) {
      this.attendanceForm.patchValue({
        attendanceDate: this.data.attendanceLog.attendanceDate,
        checkInTime: this.data.attendanceLog.checkInTime,
        checkOutTime: this.data.attendanceLog.checkOutTime,
        hoursWorked: this.data.attendanceLog.hoursWorked,
        attendanceStatus: this.data.attendanceLog.attendanceStatus,
        employeeId: this.data.attendanceLog.employeeId,
        approvedById: this.data.attendanceLog.approvedById
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      attendanceDate: ['', [Validators.required]],
      checkInTime: ['', [Validators.required]],
      checkOutTime: [''],
      hoursWorked: ['', [Validators.min(0)]],
      attendanceStatus: ['', [Validators.required]],
      employeeId: ['', [Validators.required]],
      approvedById: ['']
    });
  }

  onSubmit(): void {
    if (this.attendanceForm.valid) {
      this.loading.set(true);
      const formData = this.attendanceForm.value;

      if (this.isEdit) {
        const updateData: UpdateAttendanceLogRequest = formData;
        const attendanceId = this.data?.attendanceLog?.attendanceId;
        if (!attendanceId) {
          this.loading.set(false);
          this.snackBar.open('Error: Attendance ID is missing', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Attendance ID is undefined:', this.data);
          return;
        }
        this.attendanceService.updateAttendanceLog(attendanceId, updateData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Attendance log updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error updating attendance log', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating attendance log:', error);
          }
        });
      } else {
        const createData: CreateAttendanceLogRequest = formData;
        this.attendanceService.createAttendanceLog(createData).subscribe({
          next: () => {
            this.loading.set(false);
            this.snackBar.open('Attendance log created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.dialogRef.close(true);
          },
          error: (error) => {
            this.loading.set(false);
            this.snackBar.open('Error creating attendance log', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating attendance log:', error);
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
  selector: 'app-attendance-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,FormsModule,
    MatCardModule,
    MatSelectModule,
    HttpClientModule
  ],
  template: `
    <mat-card class="attendance-card">
      <mat-card-header>
        <mat-card-title>Attendance Logs</mat-card-title>
        <div class="spacer"></div>
        <mat-form-field class="filter-field">
          <mat-label>Filter by Employee</mat-label>
          <mat-select [(ngModel)]="selectedEmployeeId" (ngModelChange)="filterByEmployee()">
            <mat-option [value]="null">All Employees</mat-option>
            <mat-option *ngFor="let employee of employees()" [value]="employee.employeeId">
              {{ employee.firstName }} {{ employee.lastName }}
            </mat-option>
          </mat-select>
        </mat-form-field>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          Add Attendance Log
        </button>
      </mat-card-header>

      <mat-card-content>
        <div *ngIf="loading()" class="loading-container">
          <mat-spinner></mat-spinner>
        </div>

        <div *ngIf="!loading()">
          <table mat-table [dataSource]="attendanceLogs()" class="full-width">
            <ng-container matColumnDef="attendanceDate">
              <th mat-header-cell *matHeaderCellDef>Date</th>
              <td mat-cell *matCellDef="let log">{{ log.attendanceDate | date:'mediumDate' }}</td>
            </ng-container>

            <ng-container matColumnDef="checkInTime">
              <th mat-header-cell *matHeaderCellDef>Check-In</th>
              <td mat-cell *matCellDef="let log">{{ log.checkInTime }}</td>
            </ng-container>

            <ng-container matColumnDef="checkOutTime">
              <th mat-header-cell *matHeaderCellDef>Check-Out</th>
              <td mat-cell *matCellDef="let log">{{ log.checkOutTime || 'N/A' }}</td>
            </ng-container>

            <ng-container matColumnDef="hoursWorked">
              <th mat-header-cell *matHeaderCellDef>Hours Worked</th>
              <td mat-cell *matCellDef="let log">{{ log.hoursWorked || 'N/A' }}</td>
            </ng-container>

            <ng-container matColumnDef="attendanceStatus">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let log">{{ log.attendanceStatus }}</td>
            </ng-container>

            <ng-container matColumnDef="employee">
              <th mat-header-cell *matHeaderCellDef>Employee</th>
              <td mat-cell *matCellDef="let log">
                {{ getEmployeeName(log.employeeId) }}
              </td>
            </ng-container>

            <ng-container matColumnDef="approvedBy">
              <th mat-header-cell *matHeaderCellDef>Approved By</th>
              <td mat-cell *matCellDef="let log">
                {{ log.approvedById ? getEmployeeName(log.approvedById) : 'N/A' }}
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let log">
                <button mat-icon-button (click)="openEditDialog(log)" color="primary">
                  edit
                </button>
                <button mat-icon-button (click)="deleteAttendanceLog(log)" color="warn">
                  delete
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div *ngIf="attendanceLogs().length === 0" class="text-center mt-16">
            <p>No attendance logs found. Create a new attendance log!</p>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./attendance.component.scss']
})
export class AttendanceListComponent implements OnInit {
  attendanceLogs = signal<AttendanceLog[]>([]);
  employees = signal<Employee[]>([]);
  loading = signal(false);
  selectedEmployeeId: number | null = null;
  displayedColumns: string[] = [
    'attendanceDate',
    'checkInTime',
    'checkOutTime',
    'hoursWorked',
    'attendanceStatus',
    'employee',
    'approvedBy',
    'actions'
  ];

  constructor(
    private attendanceService: AttendanceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadAttendanceLogs();
  }

  loadEmployees(): void {
    this.attendanceService.getAllEmployees().subscribe({
      next: (employees) => this.employees.set(employees),
      error: (error) => {
        this.snackBar.open('Error loading employees', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading employees:', error);
      }
    });
  }

  loadAttendanceLogs(): void {
    this.loading.set(true);
    this.attendanceService.getAllAttendanceLogs().subscribe({
      next: (logs) => {
        this.attendanceLogs.set(logs);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.snackBar.open('Error loading attendance logs', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading attendance logs:', error);
      }
    });
  }

  filterByEmployee(): void {
    this.loading.set(true);
    if (this.selectedEmployeeId) {
      this.attendanceService.getAttendanceLogsByEmployee(this.selectedEmployeeId).subscribe({
        next: (logs) => {
          this.attendanceLogs.set(logs);
          this.loading.set(false);
        },
        error: (error) => {
          this.loading.set(false);
          this.snackBar.open('Error filtering attendance logs', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error filtering attendance logs:', error);
        }
      });
    } else {
      this.loadAttendanceLogs();
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(AttendanceFormComponent, {
      width: '500px',
      data: { attendanceLog: null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAttendanceLogs();
      }
    });
  }

  openEditDialog(log: AttendanceLog): void {
    const dialogRef = this.dialog.open(AttendanceFormComponent, {
      width: '500px',
      data: { attendanceLog: log }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAttendanceLogs();
      }
    });
  }

  deleteAttendanceLog(log: AttendanceLog): void {
    if (confirm(`Are you sure you want to delete the attendance log for ${this.getEmployeeName(log.employeeId)} on ${log.attendanceDate}?`)) {
      this.attendanceService.deleteAttendanceLog(log.attendanceId!).subscribe({
        next: () => {
          this.loadAttendanceLogs();
          this.snackBar.open('Attendance log deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          this.snackBar.open('Error deleting attendance log', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting attendance log:', error);
        }
      });
    }
  }

  getEmployeeName(employeeId: number): string {
    const employee = this.employees().find(emp => emp.employeeId === employeeId);
    return employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown';
  }
}