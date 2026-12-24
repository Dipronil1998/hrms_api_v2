const CreatePatxUseCase = require('../strategies/create-ptax.strategies');
const GetPtaxUseCase = require('../strategies/get-ptax.strategies');
const GetPtaxByIdUseCase = require('../strategies/get-ptax-by-id.strategies');
const UpdatePtaxByIdUseCase = require('../strategies/update-ptax-by-id.strategies');
const CreateLWFUseCase = require('../strategies/create-lwf.strategies');
const UpdateLWFUseCase = require('../strategies/update-lwf.strategies');

class PtaxService {
  constructor({ ptaxRepository }) {
    this.createPtaxUseCase = new CreatePatxUseCase(ptaxRepository);
    this.getPtaxUseCase = new GetPtaxUseCase(ptaxRepository);
    this.getPtaxByIdUseCase = new GetPtaxByIdUseCase(ptaxRepository);
    this.updatePtaxByIdUseCase = new UpdatePtaxByIdUseCase(ptaxRepository);
    this.createLWFUseCase = new CreateLWFUseCase(ptaxRepository);
    this.updateLWFUseCase = new UpdateLWFUseCase(ptaxRepository);
  }

  async createPtax(ptaxData) {
    return this.createPtaxUseCase.execute(ptaxData);
  }

  async getPtax() {
    return this.getPtaxUseCase.execute();
  }

  async getPtaxById(ptaxId) {
    return this.getPtaxByIdUseCase.execute(ptaxId);
  }

  async updatePtaxById(ptaxData, ptaxId) {
    return this.updatePtaxByIdUseCase.execute(ptaxData, ptaxId);
  }

  async createLWF(LWFData) {
    console.log(LWFData, "LWF body");
    // return
    return this.createLWFUseCase.execute(LWFData);
  }

  async updateLWF(LWFData, lwfId) {
    console.log(LWFData, "LWF body");
    // return
    return this.updateLWFUseCase.execute(LWFData, lwfId);
  }
}

module.exports = PtaxService;
