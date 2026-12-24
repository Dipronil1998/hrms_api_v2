const { NOT_FOUND } = require("../../../../shared/constants/status-codes.constant");

class ExportOtUseCase {
  constructor(otRepository) {
    this.otRepository = otRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const findEmployee = await this.otRepository.findEmployee(Number(userData.org_id), Number(userData.user_id), startOfMonth, endOfMonth);

    if (Array.isArray(findEmployee) && findEmployee.length === 0 ) {
      const error = new Error('Employee not found!');
      error.statusCode = NOT_FOUND;
      throw error;
    }

    let data = [];
    let columns = [
      { header: 'EmpCode', key: 'empcode', width: 10 },
      { header: 'Name', key: 'name', width: 30 }
    ]

    for (let index = 0; index < findEmployee.length; index++) {
      data.push({
        empcode: findEmployee[index].employee_id,
        name: `${findEmployee[index].first_name} ${findEmployee[index].last_name}`,
      });

      for (let currentDate = new Date(startOfMonth); currentDate <= endOfMonth; currentDate.setUTCDate(currentDate.getUTCDate() + 1)) {
        if (index == 0) {
          columns.push({ header: `${currentDate.toISOString().split('T')[0]}`, key: `${currentDate.toISOString().split('T')[0]}`, width: 15 });
        }
        data[index][currentDate.toISOString().split('T')[0]] = '';
      }
    }
    return {columns, data};
  }
}

module.exports = ExportOtUseCase;
