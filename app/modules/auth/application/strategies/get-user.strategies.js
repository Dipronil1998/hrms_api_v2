class GetUserStrategies {
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  async execute(id) {
    const user = await this.authRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
  }
}

module.exports = GetUserStrategies;
