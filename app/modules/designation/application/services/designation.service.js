const CreateDesignationUseCase = require('../strategies/create-designation.strategies');
const GetAllDesignationUseCase = require('../strategies/list-designation.strategies');
const FindOneDesignationUseCase = require('../strategies/find-designations.strategies');
const DeleteOneDesignationUseCase = require('../strategies/delete-designation.strategies');
const UpdateDesignationUseCase = require('../strategies/update-designation.strategies');

class DesignationService {
  constructor({ designationRepository }) {
    this.createDesignationUseCase = new CreateDesignationUseCase(designationRepository);
    this.getAllDesignationUseCase = new GetAllDesignationUseCase(designationRepository);
    this.findOneDesignationUseCase = new FindOneDesignationUseCase(designationRepository);
    this.deleteOneDesignationUseCase = new DeleteOneDesignationUseCase(designationRepository);
    this.updateDesignationUseCase = new UpdateDesignationUseCase(designationRepository);
  }

  async createDesignation(UserData) {
    return this.createDesignationUseCase.execute(UserData);
  }

  async getAllDesignation({orgId, queryParams}) {
    return this.getAllDesignationUseCase.execute(orgId, queryParams);
  }

  async getOneDesignation(designationId, orgId) {
    return this.findOneDesignationUseCase.execute(designationId, orgId);
  }

  async deleteOneDesignation(designationId, orgId) {
    return this.deleteOneDesignationUseCase.execute(designationId, orgId);
  }

  async updateDesignation(designationData, designationId, orgId) {
    return this.updateDesignationUseCase.execute(designationData, designationId, orgId);
  }
}

module.exports = DesignationService;
