const EmployeeFactory = require('../factories/employee.factories');
const { validateApplyLeave } = require('../../schemas/employee.schema');
const { CONFLICT, NOT_FOUND, UNPROCESSABLE_ENTITY } = require('../../../../shared/constants/status-codes.constant');

class ApplyLeaveUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId, applyLeaveData, userData) {
    const validatedData = validateApplyLeave(applyLeaveData);

    let startDate = new Date(validatedData.apply_leave[0].start_date);
    let endDate = '';
    let leave_ids = []
    validatedData.apply_leave.map((leave) => {
      endDate = new Date(leave.end_date)
      leave_ids.push(leave.leave_type_id);
    });

    const findEmployee = await this.employeeRepository.findById(Number(userData.org_id),  Number(empId));

    if (!findEmployee) {
      const error = new Error(`Employee not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const findOrgLeaves = await this.employeeRepository.findOrgLeavs(Number(userData.org_id), findEmployee.employment_type, leave_ids);

    if (Array.isArray(findOrgLeaves) && (leave_ids.length != findOrgLeaves.length)) {
      const error = new Error(`Incorrect leave_type_id!`);
      error.statusCode = UNPROCESSABLE_ENTITY;
      throw error;
    }

    // find duplicate apply leave
    const checkDuplicateLeave = await this.employeeRepository.findDuplicateApplyLeave(Number(userData.org_id), Number(empId), findEmployee.employment_type, startDate, endDate);

    // check duplicate apply leave exist or not
    if (Array.isArray(checkDuplicateLeave) && checkDuplicateLeave.length > 0) {
      const error = new Error("You can't apply duplicate leave !'");
      error.statusCode = CONFLICT;
      throw error;
    }

    let updateLeaveBalanceData = [];

    // check apply leave details for reduce leave balance
    for (const leave of validatedData.apply_leave) {
      // count days
      const leaveDays = Math.round((new Date(leave.end_date).getTime() - new Date(leave.start_date).getTime()) / (1000 * 60 * 60 * 24) + 1);

      // find leave balance by leave_type_id & org_id & employee_id
      const findBalanceLeave = await this.employeeRepository.findBalanceLeave(Number(leave?.leave_type_id), Number(userData.org_id), Number(empId), findEmployee.employment_type);

      // check leave balance exist or not
      if (Array.isArray(findBalanceLeave) && findBalanceLeave.length > 0) {
        if (findBalanceLeave[0].leave_types.leave_type_name != 'LOP' && findBalanceLeave[0].leave_types.leave_type_name != 'Sanction Leave') {
          // check total leave balance is exist for taking leave
          if (Number(findBalanceLeave[0].total_leaves) >= Number(leaveDays)) {
            // arrange update leave balance data
            updateLeaveBalanceData.push({
              params: {
                balance_id: Number(findBalanceLeave[0].balance_id),
                org_id: Number(userData.org_id),
                employee_id: Number(empId)
              },            
              updatedData: {
                total_leaves: Number(findBalanceLeave[0].total_leaves) - Number(leaveDays),
                used_leaves: Number(findBalanceLeave[0].used_leaves || 0) + Number(leaveDays)
              }
            });
          } else {
            const error = new Error(`You can't apply ${findBalanceLeave[0].leave_types.leave_type_name} more than ${findBalanceLeave[0].total_leaves}`);
            error.statusCode = CONFLICT;
            throw error;
            break
          }
        }
      }
    }

    // count total leave days
    const leave_days = Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24) + 1);

    // Arrange apply leave data
    const leaveData = {
      org_id: Number(userData.org_id),
      employee_id: Number(empId),
      start_date: new Date(startDate),
      end_date: new Date(endDate),
      status: "approved",
      approved_by: Number(userData.user_id),
      leave_days,
      for_emp: findEmployee.employment_type
    }

    // Create apply leave
    const applyLeave = await this.employeeRepository.createApplyLeave(leaveData);

    // check apply leave is created or not
    if (Array.isArray(applyLeave) && applyLeave.length === 0) {
      throw new Error("Error to create apply leave!");
    }
    
    // arrange data for apply leave details
    validatedData.apply_leave = validatedData.apply_leave.map(leave => ({
      ...leave,
      request_id: Number(applyLeave?.request_id),
      start_date: new Date(leave.start_date),
      end_date: new Date(leave.end_date),
      org_id: Number(userData.org_id),
      employee_id: Number(empId)
    }));

    // create apply leave details
    const applyLeaveDetail = await this.employeeRepository.createApplyLeaveDetail(validatedData);

    // check apply leave details created or not
    if (applyLeaveDetail.count > 0) {
      await this.employeeRepository.updateBalanceLeave(updateLeaveBalanceData);
    }
    
    const formObject = EmployeeFactory.leaveInfotoObject(applyLeave);
    return formObject;
  }
}

module.exports = ApplyLeaveUseCase;