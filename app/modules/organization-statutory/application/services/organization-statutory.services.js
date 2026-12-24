const CreateEsiUseCase = require('../strategies/create-esi.strategies');
const GetEsiUseCase = require('../strategies/get-esi.strategies');
const CreateOrUpdateEPFUseCase = require('../strategies/create-or-update-epf.strategies');
const FindEPFUseCase = require('../strategies/get-epf.strategies');
const CreateOrUpdateComplienceUseCase = require('../strategies/create-complience.strategies');
const FindComplienceUseCase = require('../strategies/get-complience.strategies');
const CreateOrUpdateLwfUseCase = require('../strategies/create-lwf.strategies');
const FindLwfUseCase = require('../strategies/get-lwf.strategies');

class OrganizationStatutoryService {
  constructor({ organizationStatutoryRepository }) {
    this.createEsiUseCase = new CreateEsiUseCase(organizationStatutoryRepository);
    this.getEsiUseCase = new GetEsiUseCase(organizationStatutoryRepository);
    this.createOrUpdateEPFUseCase = new CreateOrUpdateEPFUseCase(organizationStatutoryRepository);
    this.findEPFUseCase = new FindEPFUseCase(organizationStatutoryRepository);
    this.createOrUpdateComplienceUseCase = new CreateOrUpdateComplienceUseCase(
      organizationStatutoryRepository
    );
    this.findComplienceUseCase = new FindComplienceUseCase(organizationStatutoryRepository);

    this.createOrUpdateLwfUseCase = new CreateOrUpdateLwfUseCase(organizationStatutoryRepository);
    this.findLwfUseCase = new FindLwfUseCase(organizationStatutoryRepository);
  }

  async createOrUpdateEsi(esiData, userData) {
    return this.createEsiUseCase.execute(esiData, userData);
  }

  async getEsi(orgId) {
    return this.getEsiUseCase.execute(orgId);
  }

  async createOrUpdateComplience(esiData, userData) {
    return this.createOrUpdateComplienceUseCase.execute(esiData, userData);
  }

  async getComplience(orgId) {
    return this.findComplienceUseCase.execute(orgId);
  }

  async createOrUpdateEPF(epfData) {
    return this.createOrUpdateEPFUseCase.execute(epfData);
  }

  async getEpf(orgId) {
    return this.findEPFUseCase.execute(orgId);
  }

  async createOrUpdateLWF(epfData) {
    return this.createOrUpdateLwfUseCase.execute(epfData);
  }

  async getLWF(orgId) {
    return this.findLwfUseCase.execute(orgId);
  }
}

module.exports = OrganizationStatutoryService;
