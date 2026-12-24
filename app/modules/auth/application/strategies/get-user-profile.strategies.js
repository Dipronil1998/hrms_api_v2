class GetProfileUseCase {
  constructor(authRepository) {
    this.authRepository = authRepository
  }

  async execute(userData) {
    const user = await this.authRepository.findUserProfile(userData)
    if (Array.isArray(user) && user.length === 0) {
      throw new Error('User not found');
    }
    return user
  }
}

module.exports = GetProfileUseCase