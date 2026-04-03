import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee.service';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return employees', (done) => {
    service.getEmployees().subscribe(employees => {
      expect(employees.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should search employees by name', (done) => {
    service.searchEmployees('Sarah').subscribe(results => {
      expect(results.length).toBe(1);
      expect(results[0].firstName).toBe('Sarah');
      done();
    });
  });

  it('should search employees by department', (done) => {
    service.searchEmployees('Technology').subscribe(results => {
      expect(results.length).toBeGreaterThan(1);
      results.forEach(e => expect(e.department).toBe('Technology'));
      done();
    });
  });

  it('should return departments', () => {
    const depts = service.getDepartments();
    expect(depts).toContain('Technology');
    expect(depts).toContain('Compliance');
  });
});
