const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class AdminController {
  constructor({ adminService }) {
    this.adminService = adminService;
  }

  async createAllowances(req, res, next) {
    try {
      const allowance = await this.adminService.createAllowance(req.body);
      return successResponse(res, CREATED, allowance);
    } catch (error) {
      next(error);
    }
  }

  async findAllowanceMasters(req, res, next) {
    try {
      const allowanceMasters = await this.adminService.findAllowanceMaster(req.query);
      return successResponse(res, OK, allowanceMasters);
    } catch (error) {
      next(error);
    }
  }

  async findOneAllowanceMasters(req, res, next) {
    try {
      const allowanceMaster = await this.adminService.findOneAllowanceMaster(req?.params?.id);
      return successResponse(res, OK, allowanceMaster);
    } catch (error) {
      next(error);
    }
  }

  async updateAllowances(req, res, next) {
    try {
      const allowance = await this.adminService.updateAllowance({...req.body, allowanceId:req?.params?.id});
      return successResponse(res, OK, allowance);
    } catch (error) {
      next(error);
    }
  }

  async createHoliday(req, res, next) {
    try {
      const holiday = await this.adminService.createHoliday(req.body);
      return successResponse(res, CREATED, holiday);
    } catch (error) {
      next(error);
    }
  }

  async getAllHoliday(req, res, next) {
    try {
      const holidays = await this.adminService.getAllHoliday(req.query);
      return successResponse(res, OK, holidays);
    } catch (error) {
      next(error);
    }
  }

  async getOneHoliday(req, res, next) {
    try {
      const holidayId = req?.params?.id;
      const holiday = await this.adminService.getOneHoliday(holidayId);
      return successResponse(res, CREATED, holiday);
    } catch (error) {
      next(error);
    }
  }

  async updateHoliday(req, res, next){
    try {
      const holidayId = req?.params?.id;
      const holiday = await this.adminService.updateHoliday(req.body, holidayId);
      return successResponse(res, CREATED, holiday);
    } catch (error) {
      next(error);
    }
  }

  async createPtax(req, res, next) {
    try {
      const ptax = await this.adminService.createPtax(req.body);
      return successResponse(res, CREATED, ptax);
    } catch (error) {
      next(error);
    }
  }

  async listPtax(req, res, next) {
    try {
      const {state_id} = req?.query;
      const ptax = await this.adminService.getPtax(state_id ?? null);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }

  async getPtaxById(req, res, next) {
    try {
      const ptax = await this.adminService.getPtaxById(req.params.id);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }

  async updatePtaxById(req, res, next) {
    try {
      const ptax = await this.adminService.updatePtaxById(req.body, req.params.id);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }
  async createLWF(req, res, next) {
    try {
      const lwf = await this.adminService.createLWF(req.body);
      return successResponse(res, CREATED, lwf);
    } catch (error) {
      next(error);
    }
  }
  async getLWF(req, res, next) {
    try {
      const lwf = await this.adminService.getLWF();
      return successResponse(res, OK, lwf);
    } catch (error) {
      next(error);
    }
  }
  async getOneLWF(req, res, next) {
    try {
      const lwf = await this.adminService.getOneLWF(req?.params?.id);
      return successResponse(res, OK, lwf);
    } catch (error) {
      next(error);
    }
  }
  async updateLWF(req, res, next) {
    try {
      const id = req?.params?.id
      const lwf = await this.adminService.updateLWF(req.body, id);
      return successResponse(res, OK, lwf);
    } catch (error) {
      next(error);
    }
  }
  async createESI(req, res, next) {
    try {
      const esi = await this.adminService.createESI(req.body);
      return successResponse(res, CREATED, esi);
    } catch (error) {
      next(error);
    }
  }
  async getESI(req, res, next) {
    try {
      const esi = await this.adminService.getESI();
      return successResponse(res, OK, esi);
    } catch (error) {
      next(error);
    }
  }
  async getOneESI(req, res, next) {
    try {
      const esi = await this.adminService.getOneESI(req?.params?.id);
      return successResponse(res, OK, esi);
    } catch (error) {
      next(error);
    }
  }
  async updateESI(req, res, next) {
    try {
      const id = req?.params?.id
      const esi = await this.adminService.updateESI(req.body, id);
      return successResponse(res, OK, esi);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AdminController;
