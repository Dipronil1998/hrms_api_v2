const State = require('../../entities/state.entity');

class StateFactory {
  static fromObject(obj) {
    return new State(obj);
  }

  static toArrayObject(state) {
    return state;
  }
}

module.exports = StateFactory;
