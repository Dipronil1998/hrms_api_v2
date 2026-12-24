const GetAllStateUseCase = require('../strategies/list-state.strategies');

class StateService {
  constructor({ stateRepository }) {
    this.getAllStateUseCase = new GetAllStateUseCase(stateRepository);
  }

  async getAllState() {
    return this.getAllStateUseCase.execute();
  }
}

module.exports = StateService;
