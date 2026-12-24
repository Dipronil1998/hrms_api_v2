const { NOT_FOUND, CONFLICT } = require("../../../../shared/constants/status-codes.constant");
const { validateCreateApproveAttendance } = require('../../schemas/attendance.schema');
const moment = require('moment');

class CreateApproveAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  // async execute(userData, approveAttendanceData) {
  //   // Validate the input data using the department schema
  //   const validatedData = validateCreateApproveAttendance(approveAttendanceData);

  //   const date = validatedData?.date;
  //   // Start of the month
  //   const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

  //   // End of the month (using the 0th day of the next month)
  //   const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

  //   const total_month_days = Number((endOfMonth.toISOString().split('T')[0]).split("-")[2]);

  //   const month = Number((endOfMonth.toISOString().split('T')[0]).split('-')[1]);
  //   const year = Number((endOfMonth.toISOString().split('T')[0]).split('-')[0]);

  //   const findDuplicateApproveAttendance = await this.attendanceRepository.findDuplicateApproveAttendance(Number(userData.org_id), month, year);

  //   if (Array.isArray(findDuplicateApproveAttendance) && findDuplicateApproveAttendance.length > 0) {
  //     const error = new Error(`Attendance already approve month of ${moment().month(month - 1).format('MMMM')} and year ${year}`);
  //     error.statusCode = CONFLICT;
  //     throw error;
  //   }

  //   const findEmployee = await this.attendanceRepository.findEmployee(Number(userData.org_id), Number(userData.user_id), startOfMonth, endOfMonth);

  //   if (Array.isArray(findEmployee) && findEmployee.length === 0) {
  //     const error = new Error('Employee not found!');
  //     error.statusCode = NOT_FOUND;
  //     throw error;
  //   }

  //   const findLeave = await this.attendanceRepository.findLeaveType();
  //   const leaveType = findLeave.filter(item => item.leave_type_name !== "LOP" && item.leave_type_name !== "Sanction Leave");

  //   let approveAttendanceDatas = []

  //   for (let index = 0; index < findEmployee.length; index++) {
  //     let declared_holiday = 0, total_weekly_off = 0, lop = 0, total_payable_leave = 0, ot_hours = 0;

  //     const findAttendance = await this.attendanceRepository.findAllEmployeeAttendance(Number(userData.org_id), Number(findEmployee[index].employee_id), startOfMonth, endOfMonth);
  //     if (Array.isArray(findAttendance) && findAttendance.length > 0) {
  //       findAttendance.map(async (element, i) => {
  //         if (element.status === 'H' || element.status === 'h') {
  //           declared_holiday++;
  //         }

  //         if (element.status === 'WH' || element.status === 'wh' || element.status === 'Wh' || element.status === 'wH') {
  //           total_weekly_off++;
  //         }

  //         if (element.status === 'LOP' || element.status === 'lop') {
  //           lop++;
  //         }
  //         leaveType.forEach(item => {
  //           if (item.leave_type_name === element.status) {
  //             total_payable_leave++;
  //           }
  //         })

  //       });
  //       const findOt = await this.attendanceRepository.findOt(Number(userData.org_id), Number(findEmployee[index].employee_id), startOfMonth, endOfMonth);

  //       if (Array.isArray(findOt) && findOt.length > 0) {
  //         ot_hours = (findOt[0].total_hour * 60) + findOt[0].total_minute;
  //       }

  //       const empType = await this.attendanceRepository.findEmployeeType(findEmployee[index].employee_id)

  //       const joinDate = new Date(findEmployee[index].join_date);
  //       const adjustedStartOfMonth = joinDate > startOfMonth ? joinDate : startOfMonth;
  //       // const month_days = Math.ceil((endOfMonth - adjustedStartOfMonth) / (1000 * 60 * 60 * 24)) + 1;
  //       const month_days = Math.floor((endOfMonth.getTime() - adjustedStartOfMonth.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        
  //       approveAttendanceDatas.push({
  //         org_id: Number(userData.org_id),
  //         employee_id: Number(findEmployee[index].employee_id),
  //         month,
  //         year,
  //         month_days: total_month_days,
  //         declared_holiday,
  //         total_weekly_off,
  //         // scopeOfWorkDays: (month_days - total_weekly_off - declared_holiday),
  //         scopeOfWorkDays: empType && empType.salary_type === 'wages'
  //           ? Math.max(0, (empType.wages_day ?? 0) - total_weekly_off - declared_holiday)
  //           : Math.max(0, (month_days - total_weekly_off - declared_holiday)),
  //         ncp_days: lop,
  //         total_payable_leave,
  //         // payable_days: (month_days - lop),
  //         payable_days: empType && empType.salary_type === 'wages'
  //           ? (empType.wages_day - lop)
  //           : (month_days - lop),
  //         present_days: (month_days - total_weekly_off - declared_holiday - (lop + total_payable_leave)),
  //         ot_hours
  //       });
  //     }
  //   }
  //   if (approveAttendanceDatas.length > 0) {
  //     const saveApproveAttendance = await this.attendanceRepository.createApprovedAttendance(approveAttendanceDatas);
  //     if (saveApproveAttendance.count > 0) {
  //       return true;
  //     } else {
  //       return false;
  //     }
  //   } else {
  //     return false;
  //   }

  // };

  async execute(userData, approveAttendanceData) {
    const { date } = approveAttendanceData;

    const parsedDate = new Date(date);
    const month = parsedDate.getMonth() + 1; 
    const year = parsedDate.getFullYear();

    const updateApproveAttendance = await this.attendanceRepository.approveAttendance(userData.org_id,month,year )
    console.log(updateApproveAttendance.count,"updateApproveAttendance");
    if(updateApproveAttendance.count > 0)
      return true;
    else
      return false;
    
  };
}

module.exports = CreateApproveAttendanceUseCase;