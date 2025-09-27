import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Designation, CreateDesignationRequest, UpdateDesignationRequest } from '../../core/models/designation.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {
  private readonly API_URL = `${environment.apiUrl}/designations`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Designation[]> {
    return this.http.get<Designation[]>(this.API_URL);
  }

  getById(id: number): Observable<Designation> {
    return this.http.get<Designation>(`${this.API_URL}/${id}`);
  }

  create(designation: CreateDesignationRequest): Observable<Designation> {
    return this.http.post<Designation>(this.API_URL, designation);
  }

  update(id: number, designation: UpdateDesignationRequest): Observable<Designation> {
    return this.http.put<Designation>(`${this.API_URL}/${id}`, designation);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}