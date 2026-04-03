import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../../services/employee.service';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  isLoading = true;
  selectedDepartment = 'all';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe(employees => {
      this.employees = employees;
      this.filteredEmployees = employees;
      this.isLoading = false;
    });
  }

  onSearchChanged(query: string): void {
    this.employeeService.searchEmployees(query).subscribe(results => {
      this.filteredEmployees = this.applyDepartmentFilter(results);
    });
  }

  onDepartmentChanged(department: string): void {
    this.selectedDepartment = department;
    this.filteredEmployees = this.applyDepartmentFilter(this.employees);
  }

  private applyDepartmentFilter(employees: Employee[]): Employee[] {
    if (this.selectedDepartment === 'all') return employees;
    return employees.filter(e => e.department === this.selectedDepartment);
  }
}
