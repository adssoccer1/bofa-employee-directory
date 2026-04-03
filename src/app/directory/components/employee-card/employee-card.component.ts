import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-employee-card',
  templateUrl: './employee-card.component.html',
  styleUrls: ['./employee-card.component.scss']
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;

  constructor(private router: Router) {}

  getInitials(): string {
    return this.employee.firstName.charAt(0) + this.employee.lastName.charAt(0);
  }

  viewDetails(): void {
    this.router.navigate(['/directory', this.employee.id]);
  }
}
