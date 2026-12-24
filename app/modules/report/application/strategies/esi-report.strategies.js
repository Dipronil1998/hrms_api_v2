class EsiReportUseCase {
    constructor(reportRepository) {
        this.reportRepository = reportRepository;
      }
    
      async execute(org, month, year,  page, pageLimit, search, order_type) {
        const epfReport = await this.reportRepository.esi(org, month, year,  page, pageLimit, search, order_type);
    
        return epfReport;
      }
}

module.exports = EsiReportUseCase;
