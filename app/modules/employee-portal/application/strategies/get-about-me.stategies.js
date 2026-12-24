class GetAboutMeUseCase {
  constructor(employeePortalRepository) {
    this.employeePortalRepository = employeePortalRepository
  }

  async execute(employeeId) {
    const user = await this.employeePortalRepository.aboutMe(employeeId)

    return user
  }
}

module.exports = GetAboutMeUseCase