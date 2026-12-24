const CreateUserUseCase = require('../strategies/create-user.strategies');
const GetUserUseCase = require('../strategies/get-user.strategies');
const GetUserByEmailUseCase = require('../strategies/get-user-by-email.strategies');
const GetProfileUseCase = require('../strategies/get-user-profile.strategies');

class AuthService {
  constructor({ authRepository, emailService, organizationRepository, employeeRepository, leaveTypeRepository }) {
    this.createUserUseCase = new CreateUserUseCase(
      authRepository,
      emailService,
      organizationRepository,
      leaveTypeRepository
    );
    this.getUserUseCase = new GetUserUseCase(authRepository);
    this.getUserByEmailUseCase = new GetUserByEmailUseCase(authRepository, organizationRepository, employeeRepository);
    this.getProfileUseCase = new GetProfileUseCase(authRepository);
  }

  async createUser(UserData) {
    return this.createUserUseCase.execute(UserData);
  }

  async getUser(id) {
    return this.getUserUseCase.execute(id);
  }

  async getUserByEmail(UserData) {
    return this.getUserByEmailUseCase.execute(UserData);
  }

  async getProfile(userData) {
    return this.getProfileUseCase.execute(userData);
  }
}

module.exports = AuthService;
