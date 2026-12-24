const fs = require("fs");
const csvParser = require("csv-parser");
const moment = require("moment");
const _ = require("lodash");

class ImportAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(attendanceConfig, file, userData) {
    const filePath = file.path;
    const attendanceData = [];

    let errors = [];

    try {
      let { month, year } = attendanceConfig;
      month = month.toString().padStart(2, "0");
      const employeeData = [];

      if (!moment(`${year}-${month}-01`, "YYYY-MM-DD", true).isValid()) {
        throw new Error("Invalid month or year provided.");
      }

      const startDate = moment(`${year}-${month}-01`, "YYYY-MM-DD");
      const endDate = startDate.clone().endOf("month");

      await new Promise((resolve, reject) => {
        let rowIndex = 0;

        fs.createReadStream(filePath)
          .pipe(csvParser())
          .on("data", (row) => {
            rowIndex++;
            const rowDates = Object.keys(row).filter((key) =>
              key.match(/^\d{4}-\d{2}-\d{2}$/)
            );
            if (rowDates.length === 0) {
              errors.push(`Row ${rowIndex}: Date format must be YYYY-MM-DD.`);
              return;
            }
            const invalidDates = rowDates.filter((date) => {
              const momentDate = moment(date, "YYYY-MM-DD", true); // Parse the date
              const formattedDate = momentDate.format("YYYY-MM-DD"); // Convert to YYYY-MM-DD
              const isValidDate = moment(formattedDate, "YYYY-MM-DD", true).isValid(); // Check if it's a valid date
              const isInRange =
                isValidDate &&
                moment(formattedDate, "YYYY-MM-DD").isBetween(
                  startDate,
                  endDate,
                  "day",
                  "[]"
                ); // Ensure it's within start and end of the month

              return !isValidDate || !isInRange;
            });

            if (invalidDates.length > 0) {
              errors.push(`Row ${rowIndex}: Invalid date(s) - ${invalidDates.join(", ")}`);
            } else {
              attendanceData.push({
                ...row,
                month,
                year,
                orgId: userData?.org_id,
              });
            }
          })
          .on("end", () => {
            resolve();
          })
          .on("error", (err) => {
            reject(err);
          });
      });

      if (errors.length > 0) {
        return { attendanceData, errors };
      } else {
        let rowIndex = 0;

        for (const e of attendanceData) {
          rowIndex++;
          let employee = await this.attendanceRepository.findEmployeeByEmpCode(e.EmpCode, e.orgId)

          if (employee.length === 0) {
            errors.push(`Row ${rowIndex}: Employee not found.`);
          } else {
            e.employee_id = employee[0].employee_id;
          }
        }

        if (errors.length > 0) {
          //     const error = new Error(`Employee not found!`);
          // error.statusCode = NOT_FOUND;
          // throw error;
          return { attendanceData, errors };
        } else {
          const transformedData = [];


          for (const entry of attendanceData) {
            const { employee_id, orgId, ...dates } = entry;

            for (const [date, status] of Object.entries(dates)) {
              if (moment(date, "YYYY-MM-DD", true).isValid() && status !== '') {
                transformedData.push({
                  employee_id,
                  org_id: orgId,
                  date: new Date(date),
                  status,
                });
                employeeData.push(
                  employee_id
                );
              }
            }
          }
          const findDuplicateApproveAttendance = await this.attendanceRepository.findDuplicateApproveAttendance(Number(userData.org_id), Number(month), Number(year));
          if (Array.isArray(findDuplicateApproveAttendance) && findDuplicateApproveAttendance.length > 0) {
            return { message: `You can't create attendance month of ${moment().month(month - 1).format('MMMM')} and year ${year} because it's already approve.`, errors };
          } else {
            await this.attendanceRepository.deleteApproveAttendance(Number(userData?.org_id), Number(month), Number(year));
          }

          await this.attendanceRepository.deleteAttendanceData(userData?.org_id, startDate.toDate(), endDate.toDate());
          const CHUNK_SIZE = 100;
          for (let i = 0; i < transformedData.length; i += CHUNK_SIZE) {
            const chunk = transformedData.slice(i, i + CHUNK_SIZE);
            await this.attendanceRepository.saveAttendanceData(chunk);
          }

          // show approve attendance data without save
          // Start of the month
          const startOfMonth = new Date(`${year}-${month}-01`);

          // End of the month (using the 0th day of the next month)
          const endOfMonth = new Date(`${year}-${month}-${new Date(year, month, 0).getDate()}`);

          const total_month_days = Number((endOfMonth.toISOString().split('T')[0]).split("-")[2]);

          const findLeave = await this.attendanceRepository.findLeaveType();
          const leaveType = findLeave.filter(item => item.leave_type_name !== "LOP" && item.leave_type_name !== "Sanction Leave");

          let approveAttendanceDatas = []
          const findEmployee = await this.attendanceRepository.findEmployeeByIds(Number(userData?.org_id), Number(userData?.user_id), startOfMonth, endOfMonth, _.uniq(employeeData));

          for (let index = 0; index < findEmployee.length; index++) {
            let declared_holiday = 0, total_weekly_off = 0, lop = 0, total_payable_leave = 0, ot_hours = 0, total_absent = 0;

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

                if (element.status === 'A' || element.status === 'a') {
                  total_absent++;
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

              const total_present_days = (month_days - total_weekly_off - declared_holiday - total_absent - (lop + total_payable_leave));
              const total_scope_of_work_days = findEmployee[index]?.employee_benefits && findEmployee[index]?.employee_benefits[0]?.salary_type === 'wages'
              ? Math.max(0, (findEmployee[index]?.employee_benefits[0]?.wages_day ?? 0) - total_weekly_off - declared_holiday)
              : Math.max(0, (month_days - total_weekly_off - declared_holiday));

              approveAttendanceDatas.push({
                org_id: Number(userData.org_id),
                employee_id: Number(findEmployee[index].employee_id),
                month: Number(month),
                year: Number(year),
                month_days: total_month_days,
                declared_holiday,
                total_weekly_off,
                scopeOfWorkDays: total_scope_of_work_days,
                ncp_days: lop,
                total_payable_leave,
                payable_days: findEmployee[index]?.employee_benefits && findEmployee[index]?.employee_benefits[0]?.salary_type === 'wages'
                  ? (total_scope_of_work_days > total_present_days ? (findEmployee[index]?.employee_benefits[0]?.wages_day - lop) : (total_present_days + total_weekly_off + declared_holiday + total_payable_leave))
                  : (month_days - lop), 
                present_days: total_present_days,
                ot_hours,
                is_approve: false
              });
            }
          }

          if (approveAttendanceDatas.length > 0) {
            const saveApproveAttendance = await this.attendanceRepository.createApprovedAttendance(approveAttendanceDatas);
            if (saveApproveAttendance.count > 0) {
              return { message: 'Attendance import successfully.', errors };
            } else {
              return { message: 'Attendance import successfully.', errors };
            }
          } else {
            return { errors };
          }
        }

      }

    } catch (error) {
      console.error("Error processing the CSV file:", error.message);
      throw new Error("Failed to process the CSV file");
    }
  }
}

module.exports = ImportAttendanceUseCase;
