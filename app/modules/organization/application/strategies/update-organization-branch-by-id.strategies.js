const OrganizationFactory = require('../factories/organization.factory');
const { validateUpdateOrganizationBranch } = require('../../schemas/organization.schema');

class UpdateOrganizationBranchByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(branchData, branchId, userData) {
    // Request validation
    const validatedData = validateUpdateOrganizationBranch(branchData); // Will throw an error if validation fails
    validatedData.date_of_est = validatedData.date_of_est == "" || validatedData.date_of_est == null  ? null : validatedData.date_of_est;

    // check exisit for updation
    const checkBranchIsUsed = await this.organizationRepository.findBranchIsUsed(userData?.org_id, branchId);
   
    if (Array.isArray(checkBranchIsUsed) && checkBranchIsUsed.length > 0) {
      throw new Error("You can't update this Branch because it is already in use somewhere.")
    }


    // check duplicate branch
    const checkDuplicateBranch = await this.organizationRepository.checkOrganizationDuplicateBranch(userData?.org_id, validatedData.branch_name, branchId);
    
    if (Array.isArray(checkDuplicateBranch) && checkDuplicateBranch.length > 0) {
      throw new Error('This branch already exist!');
    }

    
    // Update organization branch
    const updateOrganizationBranch = await this.organizationRepository.updateOrganizationBranch(
      validatedData,
      branchId,
      userData?.org_id
    );

    const formObject = OrganizationFactory.toObjectUpdateOrgBranch(updateOrganizationBranch);
    return formObject;
  }
}

module.exports = UpdateOrganizationBranchByIdUseCase;
