import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, CreateDepartmentRequest, UpdateDepartmentRequest } from '../../core/models/department.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  private readonly API_URL = `${environment.apiUrl}/departments`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(this.API_URL);
  }

  create(department: CreateDepartmentRequest): Observable<Department> {
    return this.http.post<Department>(this.API_URL, department);
  }

  update(id: number, department: UpdateDepartmentRequest): Observable<Department> {
    return this.http.put<Department>(`${this.API_URL}/${id}`, department);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}