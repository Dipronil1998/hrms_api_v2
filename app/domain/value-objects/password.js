const bcrypt = require('bcrypt');

class Password {
  constructor(value) {
    this.value = value;
  }

  async hashPassword() {
    return bcrypt.hash(this.value, 10);
  }

  async comparePassword(candidatePassword) {
    return bcrypt.compare(this.value, candidatePassword);
  }

  toString() {
    return this.value;
  }
}

module.exports = Password;
