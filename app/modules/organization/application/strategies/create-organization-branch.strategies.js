const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganizationBranch } = require('../../schemas/organization.schema');

class CreateOrganizationBranchUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(branchData, userData) {
    // Request validation
    const validatedData = validateCreateOrganizationBranch(branchData); // Will throw an error if validation fails
    validatedData.org_id = userData?.org_id;
    validatedData.status = true;
    validatedData.date_of_est = validatedData.date_of_est == "" || validatedData.date_of_est == null  ? null : validatedData.date_of_est;

    // check duplicate branch
    const checkDuplicateBranch = await this.organizationRepository.checkOrganizationDuplicateBranch(validatedData.org_id, validatedData.branch_name);
    
    if (Array.isArray(checkDuplicateBranch) && checkDuplicateBranch.length > 0) {
      throw new Error('This branch already exist!');
    }

    // create organization branch
    const savedOrganizationBranch = await this.organizationRepository.createOrganizationBranch(
      validatedData,
      userData
    );

    const formObject = OrganizationFactory.toObjectOrgBranch(savedOrganizationBranch);
    return formObject;
  }
}

module.exports = CreateOrganizationBranchUseCase;
