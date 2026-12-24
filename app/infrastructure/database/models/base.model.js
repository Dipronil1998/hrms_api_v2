class BaseModel {
  static getTableName() {
    return this.tableName;
  }

  static getColumns() {
    return this.columns || {};
  }

  static getRelationships() {
    return this.relationships || {};
  }
}

module.exports = BaseModel;
