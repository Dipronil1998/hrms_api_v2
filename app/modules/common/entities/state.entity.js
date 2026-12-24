class State {
  constructor({ stateId, stateName, stateCode, isUnionTerritory, capitalCity }) {
    this.state_id = stateId;
    this.state_name = stateName;
    this.state_code = stateCode;
    this.is_union_territory = isUnionTerritory;
    this.capital_city = capitalCity;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = State;
