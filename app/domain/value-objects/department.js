class Department {
  constructor(departmentValue) {
    if (!departmentValue) {
      throw new Error('Department cannot be empty');
    }
    this.departmentValue = departmentValue;
  }

  get department() {
    return this.departmentValue;
  }

  toString() {
    return this.departmentValue;
  }
}

module.exports = Department;
