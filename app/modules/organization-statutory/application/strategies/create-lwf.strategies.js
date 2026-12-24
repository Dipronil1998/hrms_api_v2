class CreateLwfUseCase {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(lwfData) {
    // If an LWF record already exists, update it
    await this.organizationStatutoryRepository.updateLwfOrganization(
      lwfData.is_allow_lwf,
      lwfData?.orgId
    );
    return 'updated';
  }
}

module.exports = CreateLwfUseCase;
