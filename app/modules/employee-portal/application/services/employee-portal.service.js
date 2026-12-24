const GetAboutMeUseCase = require('../strategies/get-about-me.stategies');
const GetJobDesciptionUseCase = require('../strategies/get-job-desciption.strategies');
const GetBankDetailsUseCase = require('../strategies/get-bank-details.strategies');
const GetNomineeDetailsUseCase = require('../strategies/get-nominee-details.strategies');
const UpdateProfileUseCase = require('../strategies/update-prpfile.strategies');
const GetAllHolidayUseCase = require('../strategies/get-all-holiday.strategies');
const ApplyLeaveUseCase = require('../strategies/apply-leave.strategies');
const GetApplyLeaveUseCase = require('../strategies/get-apply-leave.strategies');
const GetApplyLeaveByIdUseCase = require('../strategies/get-apply-leave-by-id.strategies');
const GetAllEsiDetailsUseCase = require('../strategies/get-esi-and-epf-details.strategies');
const GetAllKycUseCase = require('../strategies/get-all-kyc.strategies');
const CreateKycUseCase = require('../strategies/create-kyc.strategies');
const GetKycUseCase = require('../strategies/get-kyc.strategies');
const UpdateKycUseCase = require('../strategies/update-kyc.strategies');
const GetAllLoansKycUseCase = require('../strategies/get-all-loans.strategies');

class EmployeePortalService {
  constructor({ employeePortalRepository }) {
    this.getAboutMeUseCase = new GetAboutMeUseCase(employeePortalRepository);
    this.getJobDesciptionUseCase = new GetJobDesciptionUseCase(employeePortalRepository);
    this.getBankDetailsUseCase = new GetBankDetailsUseCase(employeePortalRepository);
    this.getNomineeDetailsUseCase = new GetNomineeDetailsUseCase(employeePortalRepository);
    this.updateProfileUseCase = new UpdateProfileUseCase(employeePortalRepository);
    this.getAllHolidayUseCase = new GetAllHolidayUseCase(employeePortalRepository);
    this.applyLeaveUseCase = new ApplyLeaveUseCase(employeePortalRepository);
    this.getApplyLeaveUseCase = new GetApplyLeaveUseCase(employeePortalRepository);
    this.getApplyLeaveByIdUseCase = new GetApplyLeaveByIdUseCase(employeePortalRepository);
    this.getAllEsiDetailsUseCase = new GetAllEsiDetailsUseCase(employeePortalRepository);
    this.getAllKycUseCase = new GetAllKycUseCase(employeePortalRepository);

    this.createKycUseCase = new CreateKycUseCase(employeePortalRepository);
    this.getKycUseCase = new GetKycUseCase(employeePortalRepository);
    this.updateKycUseCase = new UpdateKycUseCase(employeePortalRepository);
    this.getAllLoansKycUseCase = new GetAllLoansKycUseCase(employeePortalRepository);
  }
  async aboutMe(employeeId) {
    return this.getAboutMeUseCase.execute(employeeId);
  }

  async jobDescription(employeeId) {
    return this.getJobDesciptionUseCase.execute(employeeId);
  }

  async bankDetails(employeeId) {
    return this.getBankDetailsUseCase.execute(employeeId);
  }

  async nomineeDetails(employeeId) {
    return this.getNomineeDetailsUseCase.execute(employeeId);
  }

  async updateProfile(payload, employeeId) {
    return this.updateProfileUseCase.execute(payload, employeeId)
  }

  async holidayDetails(org_id){
    return this.getAllHolidayUseCase.execute(org_id)
  }

  async applyLeave(applyLeaveData, userData) {
    return this.applyLeaveUseCase.execute(applyLeaveData, userData);
  }

  async getApplyLeave(userData, queryParams) {
    return this.getApplyLeaveUseCase.execute(userData, queryParams);
  }

  async getApplyLeaveById(requestId, userData) {
    return this.getApplyLeaveByIdUseCase.execute(requestId, userData);
  }
  
  async esiAndEpfDetails(employeeId) {
    return this.getAllEsiDetailsUseCase.execute(employeeId);
  }

  async getAllKyc(employeeId) {
    return this.getAllKycUseCase.execute(employeeId);
  }

  async createKyc(payload, employeeId) {
    return this.createKycUseCase.execute(payload, employeeId);
  }

  async getKyc(employeeId, kycId) {
    return this.getKycUseCase.execute(employeeId, kycId);
  }

  async updateKyc(payload, employeeId, kycId) {
    return this.updateKycUseCase.execute(payload, employeeId, kycId);
  }
  async getAllLoans(employeeId) {
    return this.getAllLoansKycUseCase.execute(employeeId);

  }
}

module.exports = EmployeePortalService;
