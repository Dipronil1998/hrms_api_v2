const { validateCreateComplience } = require('../../schemas/complience.schema');

class CreateComplienceUseCase {
  constructor(complienceRepository) {
    this.complienceRepository = complienceRepository;
  }

  async execute(complienceData, userData) {
    // Validate the input data using the Complience schema
    const validatedData = validateCreateComplience(complienceData);

    // Check if a Complience record already exists for the organization
    const existingComplience = await this.complienceRepository.findComplienceByOrgId(
      userData?.org_id
    );

    if (!existingComplience) {
      // If no existing Complience record, create a new one
      await this.complienceRepository.createComplience(validatedData, userData?.org_id);
      return 'created';
    }

    // If a Complience record already exists, update it
    await this.complienceRepository.updateComplience(validatedData, userData?.org_id);
    return 'updated';
  }
}

module.exports = CreateComplienceUseCase;
