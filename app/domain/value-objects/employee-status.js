class EmployeeStatus {
  constructor(statusValue) {
    const validStatuses = ['active', 'inactive', 'onboarding', 'terminated'];
    if (!validStatuses.includes(statusValue)) {
      throw new Error('Invalid status');
    }
    this.statusValue = statusValue;
  }

  get status() {
    return this.statusValue;
  }

  toString() {
    return this.statusValue;
  }
}

module.exports = EmployeeStatus;
