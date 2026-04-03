import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private mockEmployees: Employee[] = [
    {
      id: 'EMP001', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@bofa.com',
      phone: '(704) 555-0101', department: 'Technology', title: 'Senior Software Engineer',
      location: 'Charlotte, NC', manager: 'Michael Chen', startDate: new Date('2019-03-15'),
      avatarUrl: ''
    },
    {
      id: 'EMP002', firstName: 'Michael', lastName: 'Chen', email: 'michael.chen@bofa.com',
      phone: '(704) 555-0102', department: 'Technology', title: 'Engineering Manager',
      location: 'Charlotte, NC', manager: 'David Williams', startDate: new Date('2016-08-01'),
      avatarUrl: ''
    },
    {
      id: 'EMP003', firstName: 'Jessica', lastName: 'Martinez', email: 'jessica.martinez@bofa.com',
      phone: '(212) 555-0103', department: 'Compliance', title: 'Compliance Analyst',
      location: 'New York, NY', manager: 'Robert Taylor', startDate: new Date('2021-01-10'),
      avatarUrl: ''
    },
    {
      id: 'EMP004', firstName: 'David', lastName: 'Williams', email: 'david.williams@bofa.com',
      phone: '(704) 555-0104', department: 'Technology', title: 'VP of Engineering',
      location: 'Charlotte, NC', manager: 'Lisa Brown', startDate: new Date('2014-05-20'),
      avatarUrl: ''
    },
    {
      id: 'EMP005', firstName: 'Emily', lastName: 'Davis', email: 'emily.davis@bofa.com',
      phone: '(415) 555-0105', department: 'Risk Management', title: 'Risk Analyst',
      location: 'San Francisco, CA', manager: 'Amanda Wilson', startDate: new Date('2022-06-01'),
      avatarUrl: ''
    },
    {
      id: 'EMP006', firstName: 'Robert', lastName: 'Taylor', email: 'robert.taylor@bofa.com',
      phone: '(212) 555-0106', department: 'Compliance', title: 'Head of Compliance',
      location: 'New York, NY', manager: 'Lisa Brown', startDate: new Date('2015-11-30'),
      avatarUrl: ''
    },
    {
      id: 'EMP007', firstName: 'Amanda', lastName: 'Wilson', email: 'amanda.wilson@bofa.com',
      phone: '(415) 555-0107', department: 'Risk Management', title: 'Director of Risk',
      location: 'San Francisco, CA', manager: 'Lisa Brown', startDate: new Date('2017-02-14'),
      avatarUrl: ''
    },
    {
      id: 'EMP008', firstName: 'James', lastName: 'Anderson', email: 'james.anderson@bofa.com',
      phone: '(704) 555-0108', department: 'Operations', title: 'Operations Manager',
      location: 'Charlotte, NC', manager: 'Lisa Brown', startDate: new Date('2018-09-05'),
      avatarUrl: ''
    }
  ];

  getEmployees(): Observable<Employee[]> {
    return of(this.mockEmployees).pipe(delay(300));
  }

  getEmployeeById(id: string): Observable<Employee | undefined> {
    return of(this.mockEmployees.find(e => e.id === id)).pipe(delay(200));
  }

  searchEmployees(query: string): Observable<Employee[]> {
    return this.getEmployees().pipe(
      map(employees => {
        if (!query || query.trim() === '') return employees;
        const q = query.toLowerCase();
        return employees.filter(e =>
          e.firstName.toLowerCase().includes(q) ||
          e.lastName.toLowerCase().includes(q) ||
          e.department.toLowerCase().includes(q) ||
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q)
        );
      })
    );
  }

  getDepartments(): string[] {
    return ['Technology', 'Compliance', 'Risk Management', 'Operations'];
  }
}
