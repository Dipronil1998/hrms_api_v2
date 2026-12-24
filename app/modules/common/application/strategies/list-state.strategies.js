const StateFactory = require('../factories/state.factory');

class GetOneStateStrategies {
  constructor(stateRepository) {
    this.stateRepository = stateRepository;
  }

  async execute() {
    const state = await this.stateRepository.findAll();
    const toObject = StateFactory.toArrayObject(state);

    return toObject;
  }
}

module.exports = GetOneStateStrategies;
