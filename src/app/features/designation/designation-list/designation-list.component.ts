import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { DesignationService } from '../designation.service';
import { Designation } from '../../../core/models/designation.model';
import { DesignationFormComponent } from '../designation-form/designation-form.component';

@Component({
  selector: 'app-designation-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatCardModule
  ],
  templateUrl: './designation-list.component.html',
  styleUrls: ['./designation-list.component.scss']
})
export class DesignationListComponent implements OnInit {
  designations = signal<Designation[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['designationName', 'designationCode', 'level', 'actions'];

  constructor(
    private designationService: DesignationService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDesignations();
  }

  loadDesignations(): void {
    this.loading.set(true);
    this.designationService.getAll().subscribe({
      next: (designations) => {
        this.designations.set(designations);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.snackBar.open('Error loading designations', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading designations:', error);
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(DesignationFormComponent, {
      width: '500px',
      data: { designation: null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDesignations();
      }
    });
  }

  openEditDialog(designation: Designation): void {
    const dialogRef = this.dialog.open(DesignationFormComponent, {
      width: '500px',
      data: { designation }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDesignations();
      }
    });
  }

  deleteDesignation(designation: Designation): void {
    if (confirm(`Are you sure you want to delete ${designation.designationName}?`)) {
      this.designationService.delete(designation.designationId!).subscribe({
        next: () => {
          this.loadDesignations();
          this.snackBar.open('Designation deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          this.snackBar.open('Error deleting designation', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting designation:', error);
        }
      });
    }
  }
}