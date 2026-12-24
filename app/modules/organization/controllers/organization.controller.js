const { successResponse } = require('../../../shared/handler/response.handler');
const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');

class OrganizationController {
  constructor({ organizationService }) {
    this.organizationService = organizationService;
  }

  async createOrganizationBasicInformation(req, res, next) {
    try {
      const Organization = await this.organizationService.createOrganizationBasicInformation(
        req.body,
        req.file,
        req.user
      );
      return successResponse(res, OK, Organization);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBasicInformation(req, res, next) {
    try {
      const Organization = await this.organizationService.getOrganizationBasicInformation(
        req?.user?.org_id
      );
      return successResponse(res, OK, Organization);
    } catch (error) {
      next(error);
    }
  }

  async createOrganizationBranch(req, res, next) {
    try {
      const OrganizationBranch = await this.organizationService.createOrganizationBranch(
        req.body,
        req.user
      );
      return successResponse(res, CREATED, OrganizationBranch);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBranch(req, res, next) {
    try {
      const OrganizationBranch = await this.organizationService.getOrganizationBranch(req.user);
      return successResponse(res, OK, OrganizationBranch);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBranchById(req, res, next) {
    try {
      const OrganizationBranch = await this.organizationService.getOrganizationBranchById(
        req.params.id,
        req.user
      );
      return successResponse(res, OK, OrganizationBranch);
    } catch (error) {
      next(error);
    }
  }

  async updateOrganizationBranchById(req, res, next) {
    try {
      const OrganizationBranch = await this.organizationService.updateOrganizationBranchById(
        req.body,
        req.params.id,
        req.user
      );
      return successResponse(res, OK, OrganizationBranch);
    } catch (error) {
      next(error);
    }
  }

  async createOwnershipInformation(req, res, next) {
    try {
      const Ownership = await this.organizationService.createOwnershipInformation(
        req.body,
        req.user
      );
      return successResponse(res, CREATED, Ownership);
    } catch (error) {
      next(error);
    }
  }

  async getOwnershipInformation(req, res, next) {
    try {
      const Ownership = await this.organizationService.getOwnershipInformation(req.user, req.query);
      return successResponse(res, OK, Ownership);
    } catch (error) {
      next(error);
    }
  }

  async getOwnershipInformationById(req, res, next) {
    try {
      const Ownership = await this.organizationService.getOwnershipInformationById(req.params.id, req.user);
      return successResponse(res, OK, Ownership);
    } catch (error) {
      next(error);
    }
  }

  async updateOwnershipInformationById(req, res, next) {
    try {
      const Ownership = await this.organizationService.updateOwnershipInformationById(req.body, req.params.id, req.user);
      return successResponse(res, OK, Ownership);
    } catch (error) {
      next(error);
    }
  }

  async createOrganizationBenefit(req, res, next) {
    try {
      const Benefit = await this.organizationService.createOrganizationBenefit(req.body, req.user);
      if (Benefit === 'created') {
        return successResponse(res, CREATED, 'Created benefit');
      }
      return successResponse(res, OK, 'Updated benefit');
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBenefit(req, res, next) {
    try {
      const Benefit = await this.organizationService.getOrganizationBenefit(req.user);
      return successResponse(res, OK, Benefit);
    } catch (error) {
      next(error);
    }
  }

  async createAndUpdateOrganizationPtax(req, res, next) {
    try {
      const Ptax = await this.organizationService.createAndUpdateOrganizationPtax(
        req.body,
        req.user
      );
      return successResponse(res, Ptax?.method === 'create' ? CREATED : OK, Ptax?.data);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationPtax(req, res, next) {
    try {
      const Ptax = await this.organizationService.getOrganizationPtax(req.user);
      return successResponse(res, OK, Ptax);
    } catch (error) {
      next(error);
    }
  }

  async createOrganizationBank(req, res, next) {
    try {
      const OrganizationBank = await this.organizationService.createOrganizationBank(
        req.body,
        req.user
      );
      return successResponse(res, CREATED, OrganizationBank);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBank(req, res, next) {
    try {
      const OrganizationBank = await this.organizationService.getOrganizationBank(req?.user, req.query);
      return successResponse(res, OK, OrganizationBank);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBankById(req, res, next) {
    try {
      const OrganizationBank = await this.organizationService.getOrganizationBankById(
        req.params.id,
        req.user
      );
      return successResponse(res, OK, OrganizationBank);
    } catch (error) {
      next(error);
    }
  }

  async updateOrganizationBankById(req, res, next) {
    try {
      const OrganizationBank = await this.organizationService.updateOrganizationBankById(
        req.body,
        req.params.id,
        req.user
      );
      return successResponse(res, OK, OrganizationBank);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationsList(req, res, next) {
    try {
      const OrganizationList = await this.organizationService.getOrganizationsList(req.user, req?.query);
      return successResponse(res, OK, OrganizationList);
    } catch (error) {
      next(error);
    }
  }

  async statusUpdate(req, res, next) {
    try {
      const { org_id } = req?.params;
      const { status } = req?.body;

      await this.organizationService.statusUpdate(org_id, status);
      return successResponse(res, OK, "Organization status update successfuly.");
    } catch (error) {
      next(error);
    }
  }

  async createOrganizationAdmin(req, res, next) {
    try {
      const Organization = await this.organizationService.createOrganizationAdmin(
        req.body,
        req.file,
        req.user);
      return successResponse(res, OK, "admin Organization");
    } catch (error) {
      next(error);
    }
  }

  // Create Leave Policy

  async createLeavePolicy(req, res, next) {
    try {
      const LevaePolicy = await this.organizationService.createLeavePolicy(
        req.body,
        req.user
      );
      return successResponse(res, OK, LevaePolicy);
    } catch (error) {
      next(error)
    }
  }

  // List Leave Policy
  async getLeavePolicy(req, res, next) {
    try {
      const LevaePolicy = await this.organizationService.getLeavePolicy(req.user, req.query);
      return successResponse(res, OK, LevaePolicy)
    } catch (error) {
      next(error);
    }
  }

  // Find Leave Policy by Id
  async getLeavePolicyById(req, res, next) {
    try {
      const LeavePolicy = await this.organizationService.getLeavePolicyById(req.user, req.params.id);
      return successResponse(res, OK, LeavePolicy);
    } catch (error) {
      next(error);
    }
  }

  // Update Leave Policy BY ID

  async updateLeavePolicyById(req, res, next) {
    try {
      const LeavePolicy = await this.organizationService.updateLeavePolicyById(req.body, req.params.id, req.user);
      return successResponse(res, OK, LeavePolicy);
    } catch (error) {
      next(error);
    }
  }

  async createOrgWeeklyHolidays(req, res, next) {
    try {
      const orgWeeklyHoliday = await this.organizationService.createOrgWeeklyHolidays(
        req.body,
        req.user
      );
      return successResponse(res, CREATED, orgWeeklyHoliday);
    } catch (error) {
      console.log(error);

      next(error)
    }
  }
  async updateOrgWeeklyHolidays(req, res, next) {
    try {
      const { weekId } = req?.params;
      const orgWeeklyHoliday = await this.organizationService.updateOrgWeeklyHolidays(
        req.body,
        req.user,
        weekId
      );
      return successResponse(res, OK, orgWeeklyHoliday);
    } catch (error) {
      console.log(error);

      next(error)
    }
  }

  async getOrgWeeklyHolidayById(req, res, next) {
    try {
      const weekoffData = await this.organizationService.getOrgWeeklyHolidayById(req.params.id, req.user);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async getOrgWeeklyHoliday(req, res, next) {
    try {
      const weekoffData = await this.organizationService.getOrgWeeklyHoliday(req.user);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async deleteOrgWeeklyHolidayById(req, res, next) {
    try {
      const weekoffData = await this.organizationService.deleteOrgWeeklyHolidayById(req.params.id, req.user);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBasicInformationByAdmin(req, res, next) {
    try {
      const Organization = await this.organizationService.getOrganizationBasicInformation(
        req?.params?.orgId
      );
      return successResponse(res, OK, Organization);
    } catch (error) {
      next(error);
    }
  }

  async getOrganizationBenefitByAdmin(req, res, next) {
    try {
      const Benefit = await this.organizationService.getOrganizationBenefit(req?.params);
      return successResponse(res, OK, Benefit);
    } catch (error) {
      next(error);
    }
  }

  async getOwnershipInformationByAdmin(req, res, next) {
    try {
      const Ownership = await this.organizationService.getOwnershipInformation(req.params, req.query);
      return successResponse(res, OK, Ownership);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrganizationController;
