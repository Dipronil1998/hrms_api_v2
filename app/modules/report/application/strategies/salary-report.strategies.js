
class SalaryReportUseCase {
  constructor(reportRepository) {
    this.reportRepository = reportRepository;
  }

  async execute(org, month, year,salary_type, page, limit, search, order_type, dept_id) {
    const salaryReport = await this.reportRepository.salary(org, month, year,salary_type,  page, limit, search, order_type,dept_id);

    return salaryReport;
  }
}

module.exports = SalaryReportUseCase;
