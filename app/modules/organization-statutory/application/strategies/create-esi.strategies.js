const { validateCreateEsi } = require('../../schemas/esi.schema');

class CreateEsiUseCase {
  constructor(esiRepository) {
    this.esiRepository = esiRepository;
  }

  async execute(esiData, userData) {
    // Validate the input data using the ESI schema
    const validatedData = validateCreateEsi(esiData);
    validatedData.state = validatedData?.state || null
    validatedData.employer_contribution = validatedData?.employer_contribution || null
    validatedData.employee_contribution = validatedData?.employee_contribution || null
    validatedData.coverage_date = validatedData?.coverage_date || null

    // Check if an ESI record already exists for the organization
    const existingEsi = await this.esiRepository.findEsiByOrgId(userData?.org_id);

    if (!existingEsi) {
      // If no existing ESI record, create a new one
      await this.esiRepository.createEsi(validatedData, userData?.org_id);
      return 'created';
    }

    // If an ESI record already exists, update it
    await this.esiRepository.updateEsi(validatedData, userData?.org_id);
    return 'updated';
  }
}

module.exports = CreateEsiUseCase;
