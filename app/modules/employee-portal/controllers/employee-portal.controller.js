const { ne } = require('@faker-js/faker');
const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class EmployeePortalController {
  constructor({ employeePortalService }) {
    this.employeePortalService = employeePortalService;
  }
  async aboutMe(req, res, next) {
    try {
      let employee_id = req?.user?.employee_id;
      const about = await this.employeePortalService.aboutMe(employee_id);
      return successResponse(res, OK, about);
    } catch (error) {
      next(error);
    }
  }
  async jobDescription(req, res, next) {
    try {
      let employee_id = req?.user?.employee_id;
      const jobDesciption = await this.employeePortalService.jobDescription(employee_id);
      return successResponse(res, OK, jobDesciption);
    } catch (error) {
      next(error);
    }
  }
  async bankDetails(req, res, next) {
    try {
      let employee_id = req?.user?.employee_id;
      const bankDetail = await this.employeePortalService.bankDetails(employee_id);
      return successResponse(res, OK, bankDetail);
    } catch (error) {
      next(error);
    }
  }

  async nomineeDetails(req, res, next) {
    try {
      let employee_id = req?.user?.employee_id;
      const nomineeDetail = await this.employeePortalService.nomineeDetails(employee_id);
      return successResponse(res, OK, nomineeDetail);
    } catch (error) {
      next(error);
    }
  }
  async updateProfile(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const payload = req?.body
      
      const update = await this.employeePortalService.updateProfile(payload, employee_id);
      return successResponse(res, OK, update);
    } catch (error) {
      next(error);
    }
  }

  async holiday(req, res, next) {
    try {
      let org_id = req?.user?.org_id;
      const holiday = await this.employeePortalService.holidayDetails(org_id);
      return successResponse(res, OK, holiday);
    } catch (error) {
      next(error);
    }
  }

  async applyLeave(req, res, next) {
    try {
      const applyLeave = await this.employeePortalService.applyLeave(req?.body, req?.user);
      return successResponse(res, CREATED, applyLeave);
    } catch (error) {
      next(error);
    }
  }

  async getApplyLeave(req, res, next) {
    try {
      const applyLeave = await this.employeePortalService.getApplyLeave(req?.user, req?.query);
      return successResponse(res, OK, applyLeave);
    } catch (error) {
      next(error);
    }
  }

  async getApplyLeaveById(req, res, next) {
    try {
      const applyLeave = await this.employeePortalService.getApplyLeaveById(req?.params?.id, req?.user);
      return successResponse(res, OK, applyLeave);
    } catch (error) {
      next(error);
    }
  }
  
  async esiAndEpfDetails(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const esiAndEpfDetails = await this.employeePortalService.esiAndEpfDetails(employee_id);
      return successResponse(res, OK, esiAndEpfDetails);
    } catch (error) {
      next(error);
    }
  }

  async getAllKyc(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const kyc = await this.employeePortalService.getAllKyc(employee_id);
      return successResponse(res, OK, kyc);
    } catch (error) {
      next(error);
    }
  }

  async createKyc(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      let payload = req?.body;
      if (req.files) {
        req.files.forEach((file) => {
          payload[file.fieldname] = process.env.S3_BUCKET_URL + file.key;
        });
      }
      const kyc = await this.employeePortalService.createKyc(payload, employee_id);
      return successResponse(res, CREATED, kyc);
    } catch (error) {
      next(error);
    }
  }

  async getKyc(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const kycId = req?.params?.kycId;
      const kyc = await this.employeePortalService.getKyc(employee_id, kycId);
      return successResponse(res, OK, kyc);
    } catch (error) {
      next(error);
    }
  }
  
  async updateKyc(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const kycId = req?.params?.kycId;
      const kyc = await this.employeePortalService.updateKyc(req?.body, employee_id, kycId);
      return successResponse(res, OK, kyc);
    } catch (error) {
      next(error);
    }
  }

  async getAllLoans(req, res, next) {
    try {
      const employee_id = req?.user?.employee_id;
      const kyc = await this.employeePortalService.getAllLoans(employee_id);
      return successResponse(res, OK, kyc);
    } catch (error) {
      next(error);
    }
  }
  
}

module.exports = EmployeePortalController;
