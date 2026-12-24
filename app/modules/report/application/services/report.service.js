const SalaryReportUseCase = require('../strategies/salary-report.strategies')
const PayslipReportUseCase = require('../strategies/payslip-report.strategies')
const AttendanceReportUseCase = require('../strategies/attendance-report.strategies')
const EpfReportUseCase = require('../strategies/epf-report.strategies')
const EsiReportUseCase = require('../strategies/esi-report.strategies')

class ReportService {
    constructor({ reportRepository }) {
        this.salaryReportUseCase = new SalaryReportUseCase(reportRepository);
        this.payslipReportUseCase = new PayslipReportUseCase(reportRepository);
        this.attendanceReportUseCase = new AttendanceReportUseCase(reportRepository);
        this.epfReportUseCase = new EpfReportUseCase(reportRepository);
        this.esiReportUseCase = new EsiReportUseCase(reportRepository);
    }

    async salaryReport(org, month, year, salary_type, page, limit, search, order_type,dept_id) {
        return this.salaryReportUseCase.execute(org, month, year, salary_type,  page, limit, search, order_type,dept_id);
    }

    async payslipReport(empId, org, month, year) {
        return this.payslipReportUseCase.execute(empId, org, month, year);
    }

    async attendanceReport(org, month, year,order_type) {
        return this.attendanceReportUseCase.execute(org, month, year, order_type);
    }

    async epfReport(org, month, year,  page, pageLimit, search, order_type) {
        return this.epfReportUseCase.execute(org, month, year,  page, pageLimit, search, order_type);
    }

    async esiReport(org, month, year,  page, pageLimit, search, order_type) {
        return this.esiReportUseCase.execute(org, month, year,  page, pageLimit, search, order_type);
    }
}

module.exports = ReportService;