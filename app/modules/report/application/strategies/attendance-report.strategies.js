
class AttendanceReportUseCase {
  constructor(reportRepository) {
    this.reportRepository = reportRepository;
  }

  async execute(org, month, year, order_type) {
    
    const attendanceReport = await this.reportRepository.attendance(org, month, year, order_type);
    return attendanceReport;
  }
}

module.exports = AttendanceReportUseCase;
