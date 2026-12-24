const { errorMonitor } = require('opossum');
const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');
const { successResponse, errorResponse } = require('../../../shared/handler/response.handler');


class SalaryController {
    constructor({ salaryService }) {
        this.salaryService = salaryService;
    }

    async generateSalary(req, res, next) {
        try {
            // console.log(req?.body);
            const month = req?.body?.month;
            const year = req?.body?.year;

            const salary = await this.salaryService.generateSalary(month, year, req?.user);
            return successResponse(res, CREATED, salary);
        } catch (error) {
            console.log(error);

            next(error)
        }
    }

    async getGeneratedSalary(req, res, next) {
        try {
            // console.log(req?.body);
            const month = req?.query?.month;
            const year = req?.query?.year;
            const page = req?.query?.page || 1;
            const pageLimit = req?.query?.pageLimit || "";
            const search = req?.query?.search || "";
            const orderByDirection = req?.query?.orderByDirection || 'asc';
            const orderByColumn = req?.query?.orderByColumn || 'employee_code';
            const status = req?.query?.status || null;
            const filter = req?.query?.filter || null;

            const salary = await this.salaryService.getGeneratedSalary(month, year, req?.user, page, pageLimit, search, orderByDirection, orderByColumn, status, filter);
            return successResponse(res, OK, salary);
        } catch (error) {
            console.log(error);

            next(error)
        }
    }

    async updateGenerateSalary(req, res, next) {
        try {
            const salaryId = req?.params?.salaryId;
            const salary = await this.salaryService.updateGenerateSalary(req?.body, req?.user, salaryId);
            return successResponse(res, OK, salary);
        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    async deleteGenerateSalary(req, res, next) {
        try {
            const month = req?.query?.month;
            const year = req?.query?.year;
            const salary = await this.salaryService.deleteGenerateSalary(month, year, req?.user);
            return successResponse(res, OK, salary);
        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    async approveGenerateSalary(req, res, next) {
        try {
            const month = req?.body?.month;
            const year = req?.body?.year;
            const salary = await this.salaryService.approveGenerateSalary(month, year, req?.user);
            return successResponse(res, OK, salary);
        } catch (error) {
            console.log(error);
            next(error)
        }
    }


}

module.exports = SalaryController