const { OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class EpfMasterController {
  constructor({ epfMasterService }) {
    this.epfMasterService = epfMasterService;
  }

  // async createHoliday(req, res, next) {
  //   try {
  //     const holiday = await this.holidayService.createHoliday(req.body);
  //     return successResponse(res, CREATED, holiday);
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  async getAllEpfMaster(req, res, next) {
    try {
      const epfMaster = await this.epfMasterService.getAllEpfMaster();
      return successResponse(res, OK, epfMaster);
    } catch (error) {
      next(error);
    }
  }

  // async getOneHoliday(req, res, next) {
  //   try {
  //     const holidayId = req?.params?.holidayId;
  //     const holiday = await this.holidayService.getOneHoliday(holidayId);
  //     return successResponse(res, OK, holiday);
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  // async deleteOneHoliday(req, res, next) {
  //   try {
  //     const holidayId = req?.params?.holidayId;
  //     await this.holidayService.deleteOneHoliday(holidayId);
  //     return successResponse(res, OK, 'Holiday deleted Successfully !');
  //   } catch (error) {
  //     next(error);
  //   }
  // }

  // async updateHoliday(req, res, next) {
  //   try {
  //     const holidayId = req?.params?.holidayId;
  //     await this.holidayService.updateHoliday(req.body, holidayId);
  //     return successResponse(res, OK, 'Holiday updated Successfully !');
  //   } catch (error) {
  //     next(error);
  //   }
  // }
}

module.exports = EpfMasterController;
