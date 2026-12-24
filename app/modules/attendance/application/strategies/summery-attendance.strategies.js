const { NOT_FOUND, OK } = require("../../../../shared/constants/status-codes.constant");

class SummeryAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const findEmployee = await this.attendanceRepository.findEmployees(Number(userData.org_id), Number(userData.user_id), startOfMonth, endOfMonth, queryParams);

    if (Array.isArray(findEmployee.employees) && findEmployee.employees.length === 0) {
      return findEmployee 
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


    for (const employee of findEmployee.employees) {
      let declaredHoliday = 0;

      const empJoinDate = new Date(employee.join_date);
      const effectiveStartDate = empJoinDate > startOfMonth ? empJoinDate : startOfMonth;

      let remarks = null;
      if (empJoinDate.getMonth() === new Date(date).getMonth() && empJoinDate.getFullYear() === new Date(date).getFullYear()) {
        remarks = `Joining date is current month at ${empJoinDate.toISOString().split('T')[0]}`;
      }

      const effectiveDaysCount = Math.ceil((endOfMonth - effectiveStartDate) / (1000 * 60 * 60 * 24)) + 1;

      if (Array.isArray(employee.leave_requests) && employee.leave_requests.length > 0) {
        for (let request_leave = 0; request_leave < employee.leave_requests.length; request_leave++) {
          for (let request_leave_details = 0; request_leave_details < employee.leave_requests[request_leave].leave_request_details.length; request_leave_details++) {
            const startDate = new Date(employee.leave_requests[request_leave].leave_request_details[request_leave_details].start_date);
            const endDate = new Date(employee.leave_requests[request_leave].leave_request_details[request_leave_details].end_date);

            let currentDate = new Date(startDate);

            while (currentDate <= endDate) {
              leaveDate.push({ date: currentDate.toISOString().split('T')[0], leave: employee.leave_requests[request_leave].leave_request_details[request_leave_details].leave_types.leave_type_name });

              // Increment the date by 1 day
              currentDate.setUTCDate(currentDate.getUTCDate() + 1);
            }
          }
        }
      }


      for (let currentDate = new Date(effectiveStartDate); currentDate <= endOfMonth; currentDate.setUTCDate(currentDate.getUTCDate() + 1)) {
        let findHoliday = holidays.find(date => date === currentDate.toISOString().split('T')[0]);
        if (findHoliday) {
          declaredHoliday++;
        }
      }

      const presentDaysCount = await this.attendanceRepository.countPresentDays(Number(employee.employee_id), startOfMonth, endOfMonth);
      const weeklyOffCount = await this.attendanceRepository.countWeeklyOff(Number(employee.employee_id), startOfMonth, endOfMonth);
      const lwpCount = await this.attendanceRepository.countLeaveWithOutPay(Number(employee.employee_id), startOfMonth, endOfMonth);
      const scopeOfDays = Number(totalDays || 0) - Number(weeklyOffCount || 0) - Number(declaredHoliday || 0);
      const payableDays = Number(presentDaysCount || 0) + Number(leaveDate.length || 0) + Number(weeklyOffCount || 0) + Number(declaredHoliday || 0)
      data.push({
        empId: employee.employee_id,
        empcode: employee.employee_code,
        name: `${employee.first_name} ${employee.last_name}`,
        totalDays: totalDays,
        declaredHoliday: declaredHoliday || 0,
        weeklyOffCount: weeklyOffCount || 0,
        presentDaysCount: presentDaysCount || 0,
        leaves: leaveDate.length || 0,
        lwpCount: lwpCount || 0,
        scopeOfDays: scopeOfDays,
        payableDays: payableDays,
        remarks: remarks,
        effectiveDaysCount
      });
      leaveDate = [];
    };


    return { attendance: data, pagination: findEmployee?.pagination };

  }
}

module.exports = SummeryAttendanceUseCase;