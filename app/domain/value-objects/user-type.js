class UserType {
  constructor(value) {
    const validTypes = ['admin', 'agent', 'organization_admin', 'employee', 'single'];
    if (!validTypes.includes(value) && value) {
      throw new Error('Invalid user type');
    }
    this.value = value;
  }

  toString() {
    return this.value;
  }
}

module.exports = UserType;
