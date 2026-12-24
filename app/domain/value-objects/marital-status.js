class MaritalStatus {
  constructor(statusValue) {
    const validStatuses = ['single', 'married', 'divorced', 'widowed'];
    if (!validStatuses.includes(statusValue)) {
      throw new Error('Invalid marital status');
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

module.exports = MaritalStatus;
