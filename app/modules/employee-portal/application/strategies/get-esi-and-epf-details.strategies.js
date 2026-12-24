class GetEsiAndEPFDetailsUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employeeId) {
      const esiAndEpfDetails = await this.employeePortalRepository.esiAndEpfDetails(employeeId)
      return esiAndEpfDetails
    }
  }
  
  module.exports = GetEsiAndEPFDetailsUseCase