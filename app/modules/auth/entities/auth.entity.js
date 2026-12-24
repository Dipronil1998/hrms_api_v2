const Username = require('../../../domain/value-objects/username');
const Email = require('../../../domain/value-objects/email');
const Password = require('../../../domain/value-objects/password');
const UserType = require('../../../domain/value-objects/user-type');

class User {
  constructor({ username, password, email, userType, is_active }) {
    this.username = new Username(username).toString();
    this.password = new Password(password);
    this.email = new Email(email).toString();
    this.user_type = new UserType(userType).toString();
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
    this.is_active = is_active;
  }

  async comparePassword(candidatePassword) {
    return this.password.comparePassword(candidatePassword);
  }

  async hashPassword() {
    this.password = await this.password.hashPassword();
  }
}

module.exports = User;
