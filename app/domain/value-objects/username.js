class Username {
  constructor(value) {
    if (!this.validate(value) && value) {
      throw new Error('Invalid username');
    }
    this.value = value;
  }

  validate(username) {
    return typeof username === 'string' && username.length >= 3 && username.length <= 50;
  }

  toString() {
    return this.value;
  }
}

module.exports = Username;
