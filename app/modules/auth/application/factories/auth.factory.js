const User = require('../../entities/auth.entity');

class UserFactory {
  static fromObject(obj) {
    return new User(obj);
  }

  static toObject(user) {
    return {
      user_id: user.id,
      username: user.username.toString(),
      email: user.email.toString(),
      password: user.password.toString(),
      user_type: user.user_type.toString(),
    };
  }

  static signinToObject(user, token) {
    return {
      user_id: user.id,
      email: user.email?.toString(),
      user_type: user.user_type?.toString(),
      access_token: token?.toString(),
    };
  }
}

module.exports = UserFactory;
