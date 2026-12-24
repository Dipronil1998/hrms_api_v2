
const CreateEmployeeSalaryInformationUseCase = require('../strategies/create-employee-salary.strategies');
const GetEmployeeSalaryInformationUseCase = require('../strategies/get-employee-salary.strategies');
const UpdateEmployeeSalaryInformationUseCase = require('../strategies/update-employee-salary.strategies');
const DeleteEmployeeSalaryInformationUseCase = require('../strategies/delete-employee-salary.strategies');
const ApproveEmployeeSalaryInformationUseCase = require('../strategies/approve-employee-salary.strategies');

class SalaryService {
    constructor({ salaryRepository }) {
        // this.salaryRepository = salaryRepository
        this.createEmployeeSalaryInformationUseCase = new CreateEmployeeSalaryInformationUseCase(
            salaryRepository
        );
        this.getEmployeeSalaryInformationUseCase = new GetEmployeeSalaryInformationUseCase(
            salaryRepository
        );

        this.updateEmployeeSalaryInformationUseCase = new UpdateEmployeeSalaryInformationUseCase(
            salaryRepository
        );

        this.deleteEmployeeSalaryInformationUseCase = new DeleteEmployeeSalaryInformationUseCase(
            salaryRepository
        );

        this.approveEmployeeSalaryInformationUseCase = new ApproveEmployeeSalaryInformationUseCase(
            salaryRepository
        );
    }

    async generateSalary(month, year, userData) {
        // console.log("service==", month, year, userData);
        return this.createEmployeeSalaryInformationUseCase.execute(month, year, userData);
    }

    async getGeneratedSalary(month, year, userData, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {
        // console.log("service==", month, year, userData);
        return this.getEmployeeSalaryInformationUseCase.execute(month, year, userData, page, pageLimit, search, orderByDirection, orderByColumn, status, filter);
    }

    async updateGenerateSalary(data, userData, salaryId) {
        // console.log("service==", data, userData);
        return this.updateEmployeeSalaryInformationUseCase.execute(data, userData, salaryId);
    }

    async deleteGenerateSalary(month, year, userData) {
        // console.log("service==", month, year, userData);
        return this.deleteEmployeeSalaryInformationUseCase.execute(month, year, userData);
    }

    async approveGenerateSalary(month, year, userData) {
        // console.log("service==", month, year, userData);
        return this.approveEmployeeSalaryInformationUseCase.execute(month, year, userData);
    }
}

module.exports = SalaryService