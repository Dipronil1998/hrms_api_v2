const { NOT_FOUND, FOUND } = require("../../../../shared/constants/status-codes.constant");
const moment = require('moment');

class ManualAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const month = Number((endOfMonth.toISOString().split('T')[0]).split('-')[1]);
    const year = Number((endOfMonth.toISOString().split('T')[0]).split('-')[0]);

    const findDuplicateApproveAttendance = await this.attendanceRepository.findDuplicateApproveAttendance(Number(userData.org_id), month, year);

    if (Array.isArray(findDuplicateApproveAttendance) && findDuplicateApproveAttendance.length > 0) {
      const error = new Error(`You can't create attendance month of ${moment().month(month - 1).format('MMMM')} and year ${year} because it's already approve.`);
      error.statusCode = FOUND;
      throw error;
    } else {
      await this.attendanceRepository.deleteApproveAttendance(Number(userData?.org_id), month, year);
    }

    const findDuplicateAttendance = await this.attendanceRepository.findDuplicateAttendance(Number(userData.org_id), new Date(startOfMonth), new Date(endOfMonth))

    if (Array.isArray(findDuplicateAttendance) && findDuplicateAttendance.length > 0) {
      await this.attendanceRepository.deleteAttendance(Number(userData.org_id), new Date(startOfMonth), new Date(endOfMonth));
    }


    const findEmployee = await this.attendanceRepository.findEmployee(Number(userData.org_id), Number(userData.user_id), startOfMonth, endOfMonth);

    if (Array.isArray(findEmployee) && findEmployee.length === 0) {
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

    let data = [];
    let leaveDate = [];

    for (let index = 0; index < findEmployee.length; index++) {
      if (Array.isArray(findEmployee[index].leave_requests) && findEmployee[index].leave_requests.length > 0) {
        for (let request_leave = 0; request_leave < findEmployee[index].leave_requests.length; request_leave++) {
          for (let request_leave_details = 0; request_leave_details < findEmployee[index].leave_requests[request_leave].leave_request_details.length; request_leave_details++) {
            const startDate = new Date(findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].start_date);
            const endDate = new Date(findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].end_date);

            let currentDate = new Date(startDate);

            while (currentDate <= endDate) {
              leaveDate.push({ date: currentDate.toISOString().split('T')[0], leave: findEmployee[index].leave_requests[request_leave].leave_request_details[request_leave_details].leave_types.leave_type_name });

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
        data.push({
          employee_id: findEmployee[index].employee_id,
          date: new Date(currentDate.toISOString().split('T')[0]),
          status: findEmployee[index]?.exit_formalities[0]?.exit_date ? 
            (
              findEmployee[index].join_date.toISOString().split('T')[0] <= currentDate.toISOString().split('T')[0] 
              && findEmployee[index]?.exit_formalities[0]?.exit_date.toISOString().split('T')[0] >= currentDate.toISOString().split('T')[0] ? 
              (
                findWeeklyHolidays ? 'WH' : (foundLeave ? foundLeave.leave : (findHoliday ? 'H' : 'P'))
              ) : ''
            ) 
            : (
              findEmployee[index].join_date.toISOString().split('T')[0] <= currentDate.toISOString().split('T')[0] ?
              (
                findWeeklyHolidays ? 'WH' : (foundLeave ? foundLeave.leave : (findHoliday ? 'H' : 'P'))
              ) : ''
            ),
          org_id: Number(userData.org_id)
        });
      }
      leaveDate = [];
    }

    if (data.length >= 0) {
      const saveAttendance = await this.attendanceRepository.createAttendance(data);
      if (saveAttendance.count > 0) {
        let total_month_days = Number((endOfMonth.toISOString().split('T')[0]).split("-")[2]);

        const findLeave = await this.attendanceRepository.findLeaveType();
        const leaveType = findLeave.filter(item => item.leave_type_name !== "LOP" && item.leave_type_name !== "Sanction Leave");

        let approveAttendanceDatas = []

        for (let index = 0; index < findEmployee.length; index++) {
          let declared_holiday = 0, total_weekly_off = 0, lop = 0, total_payable_leave = 0, ot_hours = 0;

          const findAttendance = await this.attendanceRepository.findAllEmployeeAttendance(Number(userData.org_id), Number(findEmployee[index].employee_id), startOfMonth, endOfMonth);
          if (Array.isArray(findAttendance) && findAttendance.length > 0) {
            findAttendance.map(async (element, i) => {
              if (element.status === 'H' || element.status === 'h') {
                declared_holiday++;
              }

              if (element.status === 'WH' || element.status === 'wh' || element.status === 'Wh' || element.status === 'wH') {
                total_weekly_off++;
              }

              if (element.status === 'LOP' || element.status === 'lop') {
                lop++;
              }
              leaveType.forEach(item => {
                if (item.leave_type_name === element.status) {
                  total_payable_leave++;
                }
              })

            });
            const findOt = await this.attendanceRepository.findOt(Number(userData.org_id), Number(findEmployee[index].employee_id), startOfMonth, endOfMonth);

            if (Array.isArray(findOt) && findOt.length > 0) {
              ot_hours = (findOt[0].total_hour * 60) + findOt[0].total_minute;
            }

            const joinDate = findEmployee[index].join_date;
            const exitDate = findEmployee[index]?.exit_formalities[0]?.exit_date;
            let month_days = 0;

            if (exitDate === undefined) {
              if (new Date(joinDate.toISOString().split('T')[0]) >= new Date(startOfMonth.toISOString().split('T')[0]) 
                && new Date(joinDate.toISOString().split('T')[0]) <= new Date(endOfMonth.toISOString().split('T')[0])
              ) {
                month_days = Number((endOfMonth.toISOString().split('T')[0]).split("-")[2]) - Number(joinDate.toISOString().split('T')[0].split('-')[2]);
              } else {
                month_days = total_month_days;
              }
            } else {
              if (new Date(joinDate.toISOString().split('T')[0]) >= new Date(startOfMonth.toISOString().split('T')[0]) 
                && new Date(joinDate.toISOString().split('T')[0]) <= new Date(endOfMonth.toISOString().split('T')[0])
              ) {
                month_days = Number(exitDate.toISOString().split('T')[0].split('-')[2]) - Number(joinDate.toISOString().split('T')[0].split('-')[2]);
              } else {
                month_days = Number(exitDate.toISOString().split('T')[0].split('-')[2]);
              }
            }

            approveAttendanceDatas.push({
              org_id: Number(userData.org_id),
              employee_id: Number(findEmployee[index].employee_id),
              month,
              year,
              month_days: total_month_days,
              declared_holiday,
              total_weekly_off,
              scopeOfWorkDays: findEmployee[index]?.employee_benefits && findEmployee[index]?.employee_benefits[0]?.salary_type === 'wages'
                ? Math.max(0, (findEmployee[index]?.employee_benefits[0]?.wages_day ?? 0) - total_weekly_off - declared_holiday)
                : Math.max(0, (month_days - total_weekly_off - declared_holiday)),
              ncp_days: lop,
              total_payable_leave,
              payable_days: findEmployee[index]?.employee_benefits && findEmployee[index]?.employee_benefits[0]?.salary_type === 'wages'
                ? (findEmployee[index]?.employee_benefits[0]?.wages_day - lop)
                : (month_days - lop),
              present_days: (month_days - total_weekly_off - declared_holiday - (lop + total_payable_leave)),
              ot_hours,
              is_approve: false
            });
          }
        }
        
        if (approveAttendanceDatas.length > 0) {
          const saveApproveAttendance = await this.attendanceRepository.createApprovedAttendance(approveAttendanceDatas);
          if (saveApproveAttendance.count > 0) {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
  }
}

module.exports = ManualAttendanceUseCase;