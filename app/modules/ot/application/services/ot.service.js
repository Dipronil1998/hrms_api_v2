const ExportOtUseCase = require('../strategies/export-ot.strategies');
const FindOtUseCase = require('../strategies/find-ot.strategies');
const ImportOtUseCase = require('../strategies/import-ot.strategies');
const CreateApproveOtUseCase = require('../strategies/create-approve-ot.strategies');
const DeleteOtUseCase = require('../strategies/delete.ot.strategies');

class OtService {
  constructor({ otRepository }) {
    this.exportOtUseCase = new ExportOtUseCase(otRepository);
    this.findOtUseCase = new FindOtUseCase(otRepository);
    this.importOtUseCase = new ImportOtUseCase(otRepository);
    this.createApproveOtUseCase = new CreateApproveOtUseCase(otRepository);
    this.deleteOtUseCase = new DeleteOtUseCase(otRepository);
  }

  async exportOt(userData, queryParams) {
    return this.exportOtUseCase.execute(userData, queryParams);
  }

  async findOt(userData, queryParams) {
    return this.findOtUseCase.execute(userData, queryParams);
  }

  async importOt(otConfig,file, userData) {
    return this.importOtUseCase.execute(otConfig, file, userData);
  }

  async createApproveOt(userData, approveOtData) {
    return this.createApproveOtUseCase.execute(userData, approveOtData);
  }

  async deleteOt(userData, queryParams) {
    return this.deleteOtUseCase.execute(userData, queryParams);
  }
}

module.exports = OtService;
