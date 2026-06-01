import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {

  apiUrl = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {

    return this.http.get<Employee[]>(this.apiUrl);

  }

  addEmployee(emp: Employee): Observable<Employee> {

    return this.http.post<Employee>(this.apiUrl, emp);

  }

  updateEmployee(id: number, emp: Employee): Observable<Employee> {

    return this.http.put<Employee>(
      `${this.apiUrl}/${id}`,
      emp
    );

  }

  deleteEmployee(id: number): Observable<Employee> {

    return this.http.delete<Employee>(
      `${this.apiUrl}/${id}`
    );

  }

}