const EmployeeFactory = require('../factories/employee.factories');
const { validateApprovedApplyLeave } = require('../../schemas/employee.schema');
const { CONFLICT, NOT_FOUND, UNPROCESSABLE_ENTITY } = require('../../../../shared/constants/status-codes.constant');

class ApprovedRequestedLeaveByIdUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(requestId, requestedLeaveData, userData) {    
    const validatedData = validateApprovedApplyLeave(requestedLeaveData);

    // If leave is rejected
    if (validatedData.status === 'rejected') {
      const rejectedLeaveData = {
        status: validatedData.status,
        approved_by: Number(userData.user_id)
      }

      // update Requested Leave status
      const rejectedRequestedLeave = await this.employeeRepository.updateRequestedLeave(Number(requestId), Number(userData?.org_id), rejectedLeaveData);
      
      const formObject = EmployeeFactory.leaveInfotoObject(rejectedRequestedLeave);
      return formObject;
    }
    

    let startDate = new Date(validatedData.apply_leave[0].start_date);
    let endDate = '';
    let leave_ids = []

    validatedData.apply_leave.map((leave) => {
      endDate = new Date(leave.end_date)
      leave_ids.push(leave.leave_type_id);
    });

    const findRequestedLeave = await this.employeeRepository.findEmployeeRequestedLeaveById(Number(requestId), Number(userData?.org_id));

    if (Array.isArray(findRequestedLeave) && findRequestedLeave.length === 0) {
      const error = new Error("Requested Leave info not found!'");
      error.statusCode = NOT_FOUND;
      throw error;
    }

    if (findRequestedLeave[0].status === 'approved') {
      const error = new Error("This requested leave already approved!'");
      error.statusCode = CONFLICT;
      throw error;
    }

    if (findRequestedLeave[0].status === 'rejected') {
      const error = new Error("You can't updated this rejected Requested Leave!'");
      error.statusCode = CONFLICT;
      throw error;
    }

    const findOrgLeaves = await this.employeeRepository.findOrgLeavs(Number(userData.org_id), findRequestedLeave[0].for_emp, leave_ids);

    if (Array.isArray(findOrgLeaves) && (leave_ids.length != findOrgLeaves.length)) {
      const error = new Error(`Incorrect leave_type_id!`);
      error.statusCode = UNPROCESSABLE_ENTITY;
      throw error;
    }

    const checkDuplicateLeave = await this.employeeRepository. findDuplicateApplyLeave(Number(userData.org_id),  Number(findRequestedLeave[0].employee_id), findRequestedLeave[0].for_emp, startDate, endDate);

    // check duplicate apply leave exist or not
    if (Array.isArray(checkDuplicateLeave) && checkDuplicateLeave.length > 0 && findRequestedLeave[0].request_id != checkDuplicateLeave[0].request_id) {
      throw new Error("You can't apply duplicate leave !");
    }

    if (
          (
            startDate >= new Date(findRequestedLeave[0].startDate) 
            && 
            startDate <= new Date(findRequestedLeave[0].end_date)
          ) 
          || 
          (
            endDate >= new Date(findRequestedLeave[0].start_date) 
            && 
            endDate <= new Date(findRequestedLeave[0].end_date)
          )
        ) {

      let updateLeaveBalanceData = [];

      // check apply leave details for reduce leave balance
      for (const leave of validatedData.apply_leave) {
        // count days
        const leaveDays = Math.round((new Date(leave.end_date).getTime() - new Date(leave.start_date).getTime()) / (1000 * 60 * 60 * 24) + 1);

        // find leave balance by leave_type_id & org_id & employee_id
        const findBalanceLeave = await this.employeeRepository.findBalanceLeave(Number(leave?.leave_type_id), Number(userData.org_id), Number(findRequestedLeave[0].employee_id), findRequestedLeave[0].for_emp);
        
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
                  employee_id: Number(findRequestedLeave[0].employee_id)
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

      // Arrange Requested leave data
      const leaveData = {
        status: validatedData.status,
        approved_by: Number(userData.user_id)
      }

      // update Requested Leave status
      const requestedLeave = await this.employeeRepository.updateRequestedLeave(Number(requestId), Number(userData?.org_id), leaveData);      

      // check Requested leave is updated or not
      if (Array.isArray(requestedLeave) && requestedLeave.length === 0) {
        throw new Error("Error to update requesyed leave!");
      }

      // arrange data for requested leave details
      validatedData.apply_leave = validatedData.apply_leave.map(leave => ({
        ...leave,
        request_id: Number(requestedLeave?.request_id),
        start_date: new Date(leave.start_date),
        end_date: new Date(leave.end_date),
        org_id: Number(userData?.org_id),
        employee_id: Number(requestedLeave?.employee_id)
      }));

      // Remove fields
      delete validatedData.status;
      delete validatedData.reason;

      // create apply leave details
      const requestedLeaveDetail = await this.employeeRepository.createApplyLeaveDetail(validatedData);

      // check apply leave details created or not
      if (requestedLeaveDetail.count > 0) {
        await this.employeeRepository.updateBalanceLeave(updateLeaveBalanceData);
      }
      
      const formObject = EmployeeFactory.leaveInfotoObject(requestedLeave);
      return formObject;
    } else {
      throw new Error(`You have to approved leaved date between ${startDate} and ${endDate}`);
    }
  }
}

module.exports = ApprovedRequestedLeaveByIdUseCase;