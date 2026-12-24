class Department {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  removeEmployee(employeeId) {
    this.employees = this.employees.filter((e) => e.id !== employeeId);
  }
}

module.exports = Department;
