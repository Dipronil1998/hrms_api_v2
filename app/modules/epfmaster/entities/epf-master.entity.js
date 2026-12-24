class EpfMaster {
  constructor({ epfMasterName, epfMasterStatus, parentId }) {
    this.epfMasterName = epfMasterName;
    this.epfMasterStatus = epfMasterStatus;
    this.parentId = parentId;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = EpfMaster;
