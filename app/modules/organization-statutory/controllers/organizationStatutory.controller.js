const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class OrganizationStatutoryController {
  constructor({ organizationStatutoryService }) {
    this.organizationStatutoryService = organizationStatutoryService;
  }

  async createESI(req, res, next) {
    try {
      const ESI = await this.organizationStatutoryService.createOrUpdateEsi(req.body, req.user);
      return successResponse(res, CREATED, ESI);
    } catch (error) {
      next(error);
    }
  }

  async getESI(req, res, next) {
    try {
      const ESI = await this.organizationStatutoryService.getEsi(req.user.org_id);
      return successResponse(res, OK, ESI);
    } catch (error) {
      next(error);
    }
  }

  async createComplience(req, res, next) {
    try {
      const Complience = await this.organizationStatutoryService.createOrUpdateComplience(
        req.body,
        req.user
      );
      return successResponse(res, CREATED, Complience);
    } catch (error) {
      next(error);
    }
  }

  async getComplience(req, res, next) {
    try {
      const Complience = await this.organizationStatutoryService.getComplience(req.user.org_id);
      return successResponse(res, OK, Complience);
    } catch (error) {
      next(error);
    }
  }

  async createEPF(req, res, next) {
    try {
      const epfInfo = { ...req?.body, orgId: req?.user?.org_id };
      const epf = await this.organizationStatutoryService.createOrUpdateEPF(epfInfo);
      if (epf === 'created') {
        return successResponse(res, CREATED, epf);
      }
      return successResponse(res, OK, epf);
    } catch (error) {
      next(error);
    }
  }

  async getEPF(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const epfDetails = await this.organizationStatutoryService.getEpf(orgId);
      return successResponse(res, CREATED, epfDetails);
    } catch (error) {
      next(error);
    }
  }

  async createLWF(req, res, next) {
    try {
      const epfInfo = { ...req?.body, orgId: req?.user?.org_id };
      await this.organizationStatutoryService.createOrUpdateLWF(epfInfo);
      // if (lwf === 'created') {
      //   return successResponse(res, CREATED, epf);
      // }
      return successResponse(res, OK, 'LWF created');
    } catch (error) {
      next(error);
    }
  }

  async getLWF(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const lwf = await this.organizationStatutoryService.getLWF(orgId);
      return successResponse(res, OK, lwf);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrganizationStatutoryController;
