const GetAllEpfMasterUseCase = require('../strategies/list-epf-master.strategies');

class EpfMasterService {
  constructor({ epfMasterRepository }) {
    this.getAllEpfMasterUseCase = new GetAllEpfMasterUseCase(epfMasterRepository);
  }

  async getAllEpfMaster() {
    return this.getAllEpfMasterUseCase.execute();
  }
}

module.exports = EpfMasterService;
