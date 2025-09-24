import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';

interface DashboardCard {
  title: string;
  count: number;
  icon: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  cards = signal<DashboardCard[]>([
    { title: 'Departments', count: 0, icon: 'business', route: '/departments', color: '#3f51b5' },
    { title: 'Designations', count: 0, icon: 'work', route: '/designations', color: '#009688' },
    { title: 'Branches', count: 0, icon: 'location_city', route: '/branches', color: '#ff9800' },
    { title: 'Employees', count: 0, icon: 'people', route: '/employees', color: '#4caf50' },
    { title: 'Roles', count: 0, icon: 'security', route: '/roles', color: '#9c27b0' },
    { title: 'Attendance', count: 0, icon: 'schedule', route: '/attendance', color: '#f44336' },
    { title: 'Leave Types', count: 0, icon: 'event_available', route: '/leave-types', color: '#607d8b' }
  ]);

  ngOnInit(): void {
    // TODO: Load actual counts from API
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // Mock data for now - replace with actual API calls
    this.cards.update(cards => cards.map(card => ({
      ...card,
      count: Math.floor(Math.random() * 100) + 1
    })));
  }
}