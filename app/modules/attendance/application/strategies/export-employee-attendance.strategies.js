const { NOT_FOUND } = require("../../../../shared/constants/status-codes.constant");

class ExportAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);
    
    const findEmployee = await this.attendanceRepository.findEmployee(Number(userData.org_id), Number(userData.user_id), startOfMonth, endOfMonth);
    
    if (Array.isArray(findEmployee) && findEmployee.length === 0 ) {
      const error = new Error('Employee not found!');
      error.statusCode = NOT_FOUND;
      throw error;
    }

    let weeklyHolidays = [];

    const findWeeklyHolidayType = await this.attendanceRepository.findWeeklyHolidayType(Number(userData.org_id));


    if (findWeeklyHolidayType && findWeeklyHolidayType?.leave_staging == true) {
      const findAllWeeklyHoliday = await this.attendanceRepository.findAllWeeklyHoliday(Number(userData.org_id));
      if (Array.isArray(findAllWeeklyHoliday) && findAllWeeklyHoliday.length > 0) {
        weeklyHolidays = findAllWeeklyHoliday;
      }
    }

    const findHoliday = await this.attendanceRepository.findAllHoliday(Number(userData.org_id));
    let holidays = [];
    
    findHoliday.map(async (holiday, i) => {
      if (holiday.holiday_type === 'National') {
        holidays.push(`${new Date().getFullYear()}-${new Date(holiday.holiday_date).getMonth() + 1}-${new Date(holiday.holiday_date).getDate()}`)
      } else {
        holidays.push(holiday.holiday_date.toISOString().split('T')[0]);
      }
    });
    
    const totalDays = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 0).getDate();
    let data = [];
    let leaveDate = [];
    let columns = [
      { header: 'EmpCode', key: 'empcode', width: 10 },
      { header: 'Name', key: 'name', width: 30 }
    ]

    for (let index = 0; index < findEmployee.length; index++) {
      // data.push({empcode: employee.employee_code, name: `${employee.first_name} ${employee.last_name}`});
      data.push({empcode: findEmployee[index].employee_code, name: `${findEmployee[index].first_name} ${findEmployee[index].last_name}`});
      
      if (Array.isArray(findEmployee[index].leave_requests) && findEmployee[index].leave_requests.length > 0) {
        for (let request_leave = 0; request_leave < findEmployee[index].leave_requests.length; request_leave++) {
          for (let request_leave_details = 0; request_leave_details < findEmployee[index].leave_requests[request_leave].leave_request_details.length; request_leave_details++) {
            const startDate = new Date(findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].start_date);
            const endDate = new Date(findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].end_date);

            let currentDate = new Date(startDate);

            while (currentDate <= endDate) {
              leaveDate.push({date: currentDate.toISOString().split('T')[0], leave: findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].leave_types.leave_type_name});

              // Increment the date by 1 day
              currentDate.setUTCDate(currentDate.getUTCDate() + 1);
            }
          }
        }
      }
      
      if (findWeeklyHolidayType && findWeeklyHolidayType?.leave_staging == false) {
        const findEmployeeAllWeeklyHoliday = await this.attendanceRepository.findAllWeeklyHoliday(Number(userData.org_id), Number(findEmployee[index].employee_id));
        if (Array.isArray(findEmployeeAllWeeklyHoliday) && findEmployeeAllWeeklyHoliday.length > 0) {
          weeklyHolidays = findEmployeeAllWeeklyHoliday;
        }
      }

      for (let currentDate = new Date(startOfMonth); currentDate <= endOfMonth; currentDate.setUTCDate(currentDate.getUTCDate() + 1)) {
        if (index == 0) {
          columns.push({ header: `${currentDate.toISOString().split('T')[0]}`, key: `${currentDate.toISOString().split('T')[0]}`, width: 15 });
        }
        let foundLeave = leaveDate.find(item => item.date === currentDate.toISOString().split('T')[0]);
        let findHoliday = holidays.find(date => date === currentDate.toISOString().split('T')[0]);
        let findWeeklyHolidays = '';
        weeklyHolidays.map((ele, index) => {
          if (new Date(currentDate.toISOString().split('T')[0]).getDay() === (ele.days - 1)) {
            if (ele.repeat === 'every_week') {
              findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
            } else {
              const date = new Date(currentDate.toISOString().split('T')[0]);
              const weekNumber = Math.ceil(date.getDate() / 7);
              if (ele.repeat === 'only_first_week' && Number(weekNumber) === 1) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'only_second_week' && Number(weekNumber) === 2) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'only_third_week' && Number(weekNumber) === 3) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'only_forth_week' && Number(weekNumber) === 4) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'only_fifth_week' && Number(weekNumber) === 5) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'first_&_third_week' && (Number(weekNumber) === 1 || Number(weekNumber) === 3)) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
              if (ele.repeat === 'second_&_forth_week' && (Number(weekNumber) === 2 || Number(weekNumber) === 4)) {
                findWeeklyHolidays = currentDate.toISOString().split('T')[0]; 
              }
            }
          }
        });
        
        data[index][currentDate.toISOString().split('T')[0]] = findEmployee[index].join_date.toISOString().split('T')[0] <= currentDate.toISOString().split('T')[0] ? (findWeeklyHolidays ? 'WH' : (foundLeave ? foundLeave.leave : (findHoliday ? 'H' : 'P'))) : '';
      }
      leaveDate = [];
    }

    return {columns, data};
    
  }
}

module.exports = ExportAttendanceUseCase;