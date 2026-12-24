const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class HolidayController {
  constructor({ holidayService }) {
    this.holidayService = holidayService;
  }

  async createHoliday(req, res, next) {
    try {
      const holiday = await this.holidayService.createHoliday({...req.body, org_id:req.user.org_id});
      return successResponse(res, CREATED, holiday);
    } catch (error) {
      next(error);
    }
  }

  async getAllHoliday(req, res, next) {
    try {
      const orgId = req?.user?.org_id || null; // statically given
      const holidays = await this.holidayService.getAllHoliday(orgId, req.query);
      return successResponse(res, OK, holidays);
    } catch (error) {
      next(error);
    }
  }

  async getOneHoliday(req, res, next) {
    try {
      const holidayId = req?.params?.holidayId;
      const holiday = await this.holidayService.getOneHoliday(holidayId);
      return successResponse(res, OK, holiday);
    } catch (error) {
      next(error);
    }
  }

  async deleteOneHoliday(req, res, next) {
    try {
      const holidayId = req?.params?.holidayId;
      
      await this.holidayService.deleteOneHoliday(holidayId, req.user.org_id);
      return successResponse(res, OK, 'Holiday deleted Successfully !');
    } catch (error) {
      next(error);
    }
  }

  async updateHoliday(req, res, next) {
    try {
      const holidayId = req?.params?.holidayId;
      await this.holidayService.updateHoliday({...req.body, org_id:req.user.org_id}, holidayId);
      return successResponse(res, OK, 'Holiday updated Successfully !');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = HolidayController;
