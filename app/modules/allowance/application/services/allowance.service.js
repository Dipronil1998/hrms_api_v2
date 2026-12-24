const CreateAllowanceUseCase = require('../strategies/create-allowance.strategies');
const FindAllowanceUseCase = require('../strategies/find-allowance.strategies');
const GetAllowanceUseCase = require('../strategies/get-allowance.strategies');
const DeleteAllowanceUseCase = require('../strategies/delete-allowance.strategies');
const UpdateAllowanceUseCase = require('../strategies/update-allowance.strategies');
const GetAllowanceMasterUseCase = require('../strategies/get-all-master-allowance.strategies');

class AllowanceService {
  constructor({ allowanceRepository }) {
    this.createAllowanceUseCase = new CreateAllowanceUseCase(allowanceRepository);
    this.findAllowanceUseCase = new FindAllowanceUseCase(allowanceRepository);
    this.getAllowanceUseCase = new GetAllowanceUseCase(allowanceRepository);
    this.deleteAllowanceUseCase = new DeleteAllowanceUseCase(allowanceRepository);
    this.updateAllowanceUseCase = new UpdateAllowanceUseCase(allowanceRepository);

    this.getAllowanceMasterUseCase = new GetAllowanceMasterUseCase(allowanceRepository);
  }

  async createAllowance(allowanceData, orgId) {
    return this.createAllowanceUseCase.execute(allowanceData, orgId);
  }

  async findAllowance(orgId, queryParams) {
    return this.findAllowanceUseCase.execute(orgId, queryParams);
  }

  async getAllowance(orgId, allowanceId) {
    return this.getAllowanceUseCase.execute(orgId, allowanceId);
  }

  async deleteAllowance(orgId, allowanceId) {
    return this.deleteAllowanceUseCase.execute(orgId, allowanceId);
  }

  async updateAllowance(aloowanceData, orgId, allowanceId) {
    return this.updateAllowanceUseCase.execute(aloowanceData, orgId, allowanceId);
  }

  async findAllowanceMaster() {
    return this.getAllowanceMasterUseCase.execute();
  }
}

module.exports = AllowanceService;
