const CreateOrganizationBasicInformationUseCase = require('../strategies/create-organization-basic-infromation.strategies');
const GetOrganizationBasicInformationUseCase = require('../strategies/get-organization-basic-infromation-by-orgid.strategies');
const CreateOrganizationBranchUseCase = require('../strategies/create-organization-branch.strategies');
const GetOrganizationBranchUseCase = require('../strategies/get-organization-branch.strategies');
const GetOrganizationBranchByIdUseCase = require('../strategies/get-organization-branch-by-id.strategies');
const UpdateOrganizationBranchByIdUseCase = require('../strategies/update-organization-branch-by-id.strategies');
const CreateOwnershipUseCase = require('../strategies/create-ownership.strategies');
const GetOwnershipUseCase = require('../strategies/get-ownership.strategies');
const GetOwnershipByIdUseCase = require('../strategies/get-ownership-by-id.strategies');
const UpdateOwnershipByIdUseCase = require('../strategies/update-ownerhip-by-id.strategies');
const GetOrganizationBenefitUseCase = require('../strategies/get-organization-benefit.strategies');
const CreateOrganizationBenefitUseCase = require('../strategies/create-organization-benefit.strategies');
const CreateOrganizationPtaxUseCase = require('../strategies/create-organization-ptax.strategies');
const GetOrganizationPtaxUseCase = require('../strategies/get-organization-ptax.strategies');
const CreateOrganizationBankUseCase = require('../strategies/create-organization-bank.strategies');
const GetOrganizationBankUseCase = require('../strategies/get-organization-bank.strategies');
const GetOrganizationBankByIdUseCase = require('../strategies/get-organization-bank-by-id.strategies');
const UpdateOrganizationBankByIdUseCase = require('../strategies/update-organization-bank-by-id.strategies');
const GetOrganizationList = require("../strategies/get-orginization-list")
const UpdateOrganizationStatus = require("../strategies/update-organization-status");
const CreateLeavePolicyUseCase = require("../strategies/create-organization-leave-policy.strategies");
const GetLeavePolicyUseCase = require('../strategies/get-organization-leave-policy.strategies');
const GetLeavePolicyByIdUseCase = require('../strategies/get-organization-leave-policy-by-id.strategies');
const UpdateLeavePolicyByIdUseCase = require('../strategies/update-organization-leave-policy-by-id.strategies');

const CreateOrganizationAdminUseCase = require('../strategies/create-organization-admin.strategies');
const CreateOrgWeeklyHolidayUseCase = require("../strategies/create-organization-weekly-holiday.strategies");
const UpdateOrgWeeklyHolidayUseCase = require("../strategies/update-organization-weekly-holiday.strategies");
const GetOrgWeeklyByIdUseCase = require("../strategies/get-organization-weekly-holiday-by-id.strategies");
const GetAllOrgWeeklyHolidayUseCase = require("../strategies/get-organization-weekly-holiday.strategies");
const DeleteAllOrgWeeklyHolidayUseCase = require("../strategies/delete-organization-weekly-holiday-by-id.strategies");

class OrganizationService {
  constructor({ organizationRepository, authRepository, leaveTypeRepository }) {
    this.createOrganizationBasicInformationUseCase = new CreateOrganizationBasicInformationUseCase(
      organizationRepository
    );
    this.getOrganizationBasicInformationUseCase = new GetOrganizationBasicInformationUseCase(
      organizationRepository
    );
    this.createOrganizationBranchUseCase = new CreateOrganizationBranchUseCase(
      organizationRepository
    );
    this.getOrganizationBranchUseCase = new GetOrganizationBranchUseCase(organizationRepository);
    this.getOrganizationBranchByIdUseCase = new GetOrganizationBranchByIdUseCase(
      organizationRepository
    );
    this.updateOrganizationBranchByIdUseCase = new UpdateOrganizationBranchByIdUseCase(
      organizationRepository
    );
    this.createOwnershipUseCaseUseCase = new CreateOwnershipUseCase(organizationRepository);
    this.getOwnershipUseCaseUseCase = new GetOwnershipUseCase(organizationRepository);
    this.getOwnershipByIdUseCaseUseCase = new GetOwnershipByIdUseCase(organizationRepository);
    this.updateOwnershipByIdUseCaseUseCase = new UpdateOwnershipByIdUseCase(organizationRepository);
    this.getOrganizationBenefitUseCase = new GetOrganizationBenefitUseCase(organizationRepository);
    this.createOrganizationBenefitUseCase = new CreateOrganizationBenefitUseCase(
      organizationRepository
    );
    this.createAndUpdateOrganizationPtaxUseCase = new CreateOrganizationPtaxUseCase(
      organizationRepository
    );
    this.getOrganizationPtaxUsecase = new GetOrganizationPtaxUseCase(organizationRepository);
    this.createOrganizationBankUseCase = new CreateOrganizationBankUseCase(organizationRepository);
    this.getOrganizationBankUseCase = new GetOrganizationBankUseCase(organizationRepository);
    this.getOrganizationBankByIdUseCase = new GetOrganizationBankByIdUseCase(
      organizationRepository
    );
    this.updateOrganizationBankByIdUseCase = new UpdateOrganizationBankByIdUseCase(
      organizationRepository
    );

    this.getOrganizationList = new GetOrganizationList(
      organizationRepository
    );

    this.updateOrganizationStatus = new UpdateOrganizationStatus(
      organizationRepository
    );

    this.createOrganizationAdminUseCase = new CreateOrganizationAdminUseCase(organizationRepository, authRepository, leaveTypeRepository)
    this.createLeavePolicyUseCase = new CreateLeavePolicyUseCase(organizationRepository);
    this.getLeavePolicyUseCase = new GetLeavePolicyUseCase(organizationRepository);
    this.getLeavePolicyByIdUseCase = new GetLeavePolicyByIdUseCase(organizationRepository);
    this.updateLeavePolicyByIdUseCase = new UpdateLeavePolicyByIdUseCase(organizationRepository);
    this.createOrgWeeklyHolidayUseCase = new CreateOrgWeeklyHolidayUseCase(organizationRepository);
    this.updateOrgWeeklyHolidayUseCase = new UpdateOrgWeeklyHolidayUseCase(organizationRepository);
    this.getOrgWeeklyByIdUseCase = new GetOrgWeeklyByIdUseCase(organizationRepository);
    this.getAllOrgWeeklyHolidayUseCase = new GetAllOrgWeeklyHolidayUseCase(organizationRepository);
    this.deleteAllOrgWeeklyHolidayUseCase = new DeleteAllOrgWeeklyHolidayUseCase(organizationRepository);
  }

  async createOrganizationBasicInformation(OrganizationData, file, userData) {
    return this.createOrganizationBasicInformationUseCase.execute(OrganizationData, file, userData);
  }

  async getOrganizationBasicInformation(orgId) {
    return this.getOrganizationBasicInformationUseCase.execute(orgId);
  }

  async createOrganizationBranch(branchData, userData) {
    return this.createOrganizationBranchUseCase.execute(branchData, userData);
  }

  async getOrganizationBranch(userData) {
    return this.getOrganizationBranchUseCase.execute(userData);
  }

  async getOrganizationBranchById(branchId, userData) {
    return this.getOrganizationBranchByIdUseCase.execute(branchId, userData);
  }

  async updateOrganizationBranchById(branchData, branchId, userData) {
    return this.updateOrganizationBranchByIdUseCase.execute(branchData, branchId, userData);
  }

  async createOwnershipInformation(OrganizationData, userData) {
    return this.createOwnershipUseCaseUseCase.execute(OrganizationData, userData);
  }

  async getOwnershipInformation(userData, queryParams) {
    return this.getOwnershipUseCaseUseCase.execute(userData, queryParams);
  }

  async getOwnershipInformationById(ownerId, userData) {
    return this.getOwnershipByIdUseCaseUseCase.execute(ownerId, userData);
  }

  async updateOwnershipInformationById(ownerData, ownerId, userData) {
    return this.updateOwnershipByIdUseCaseUseCase.execute(ownerData, ownerId, userData);
  }

  async createOrganizationBenefit(OrganizationData, userData) {
    return this.createOrganizationBenefitUseCase.execute(OrganizationData, userData);
  }

  async getOrganizationBenefit(userData) {
    return this.getOrganizationBenefitUseCase.execute(userData);
  }

  async createAndUpdateOrganizationPtax(ptaxData, userData) {
    return this.createAndUpdateOrganizationPtaxUseCase.execute(ptaxData, userData);
  }

  async getOrganizationPtax(userData) {
    return this.getOrganizationPtaxUsecase.execute(userData);
  }

  async createOrganizationBank(bankData, userdata) {
    return this.createOrganizationBankUseCase.execute(bankData, userdata);
  }

  async getOrganizationBank(userdata, queryParams) {
    return this.getOrganizationBankUseCase.execute(userdata, queryParams);
  }

  async getOrganizationBankById(bankId, userData) {
    return this.getOrganizationBankByIdUseCase.execute(bankId, userData);
  }

  async updateOrganizationBankById(bankData, bankId, userData) {
    return this.updateOrganizationBankByIdUseCase.execute(bankData, bankId, userData);
  }

  async getOrganizationsList(userData, queryParams) {
    return this.getOrganizationList.execute(userData, queryParams);
  }

  async statusUpdate(org_id, status) {
    return this.updateOrganizationStatus.execute(org_id, status);
  }

  async createOrganizationAdmin(OrganizationData, file, userData) {
    return this.createOrganizationAdminUseCase.execute(OrganizationData, file, userData)
  }

  // Create Organization Leave Policy
  async createLeavePolicy(leaveData, userData) {
    return this.createLeavePolicyUseCase.execute(leaveData, userData);
  }

  // List Organization Leave Policy
  async getLeavePolicy(userData, queryParams) {
    return this.getLeavePolicyUseCase.execute(userData, queryParams);
  }

  // Find Organozation Leave Policy by Id
  async getLeavePolicyById(userData, leavePolicyId) {
    return this.getLeavePolicyByIdUseCase.execute(userData, leavePolicyId);
  }

  // Update Organization Leave Policy ById
  async updateLeavePolicyById(leaveData, leavePolicyId, userData) {
    return this.updateLeavePolicyByIdUseCase.execute(leaveData, leavePolicyId, userData);
  }

  async createOrgWeeklyHolidays(weekoffData, userData) {
    return this.createOrgWeeklyHolidayUseCase.execute(weekoffData, userData);
  }
  async updateOrgWeeklyHolidays(weekoffData, userData, weekId) {
    return this.updateOrgWeeklyHolidayUseCase.execute(
      weekoffData,
      userData,
      weekId
    );
  }

  async getOrgWeeklyHolidayById(weekId, userData) {
    return this.getOrgWeeklyByIdUseCase.execute(weekId, userData);
  }

  async getOrgWeeklyHoliday(userData) {
    return this.getAllOrgWeeklyHolidayUseCase.execute(userData);
  }

  async deleteOrgWeeklyHolidayById(orgWeekId, userData) {
    return this.deleteAllOrgWeeklyHolidayUseCase.execute(orgWeekId, userData);
  }
}

module.exports = OrganizationService;
