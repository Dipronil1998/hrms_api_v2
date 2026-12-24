
class PayslipReportUseCase {
  constructor(reportRepository) {
    this.reportRepository = reportRepository;
  }

  async execute(empId, org, month, year) {
    const payslipReport = await this.reportRepository.payslip(empId, org, month, year);

    return payslipReport;
  }
}

module.exports = PayslipReportUseCase;
