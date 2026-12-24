const { successResponse } = require('../../../shared/handler/response.handler');
const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');

class ReportController {
  constructor({ reportService }) {
    this.reportService = reportService;
  }

  async salaryReport(req, res, next) {
    try {
      const org = req?.user;
      const { month, year,salary_type, page, pageLimit, search, order_type,dept_id } = req?.query;

      const salaryReport = await this.reportService.salaryReport(org, month, year,salary_type,  page, pageLimit, search, order_type, dept_id);
      return successResponse(res, OK, salaryReport);
    } catch (error) {
      next(error);
    }
  }

  async payslipReport(req, res, next) {
    try {
      const org = req?.user;
      const { month, year } = req?.query;
      const { empId } = req?.params;

      const payslipReport = await this.reportService.payslipReport(empId, org, month, year);
      return successResponse(res, OK, payslipReport);
    } catch (error) {
      console.log(error);
      
      next(error);
    }
  }

  async attendanceReport(req, res, next) {
    try {
      const org = req?.user;
      const { month, year, order_type } = req?.query;
      
      const attendanceReport = await this.reportService.attendanceReport(org, month, year, order_type);
      return successResponse(res, OK, attendanceReport);
    } catch (error) {
      next(error);
    }
  }

  async epfReport(req, res, next) {
    try {
      const org = req?.user;
      const { month, year, page, pageLimit, search, order_type } = req?.query;

      const salaryReport = await this.reportService.epfReport(org, month, year,  page, pageLimit, search, order_type);
      return successResponse(res, OK, salaryReport);
    } catch (error) {
      next(error)
    }
  }

  async esiReport(req, res, next) {
    try {
      const org = req?.user;
      const { month, year, page, pageLimit, search, order_type } = req?.query;

      const report = await this.reportService.esiReport(org, month, year,  page, pageLimit, search, order_type);
      return successResponse(res, OK, report);
    } catch (error) {
      next(error)
    }
  }
}

module.exports = ReportController;
