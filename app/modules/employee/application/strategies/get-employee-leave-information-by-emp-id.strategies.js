const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const EmployeeFactory = require('../factories/employee.factories');

class GetLeaveInformationEmpIdUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId, userData) {
    const findEmployee = await this.employeeRepository.findById(Number(userData?.org_id), Number(empId));

    if (!findEmployee) {
      const error = new Error(`Employee not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }
    
    const leaveType = await this.employeeRepository.findLeaveType(Number(userData?.org_id), findEmployee.employment_type);

    const leaveInfo = await this.employeeRepository.findLeaveInfoByEmpById(Number(empId), Number(userData?.org_id), Number(new Date().getFullYear()));

    if (Array.isArray(leaveInfo) && leaveInfo.length === 0) {
      // throw new Error('Employee Leave info not found');
      const error = new Error("Employee Leave info not found!'");
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const leave_details = leaveInfo[0].leave_request_details;

    delete leaveInfo[0].leave_request_details;

    const updatedLeaveType = leaveType.map(leave => ({
      ...leave.leave_types,
      leave: 0
    }));

    let month = [];

    for (let index = 1; index <= 12; index++) {
      month.push({
        month: index,
        leaveType: JSON.parse(JSON.stringify(updatedLeaveType))
      })
    }

    let used_leave = month;
    
    leave_details.map(async (element, index) => {
      // get start date and end date
      const startDate = new Date(element.start_date);
      const endDate = new Date(element.end_date);

      // run loop from start date to end date
      for (let currentDate = startDate; currentDate <= endDate; currentDate.setDate(currentDate.getDate() + 1)) {
        // get current month
        const currentMonth = currentDate.getMonth() + 1;

        // find index from array by month
        const findMonthIndex = used_leave.findIndex(itemIndex => itemIndex.month === currentMonth);

        // check if exist or not
        if (findMonthIndex >= 0) {

          // find leave_type_id from array of specific month
          const findLeaveTypeIndex = used_leave[findMonthIndex]?.leaveType.findIndex(leaveItem => leaveItem.leave_type_id === element?.leave_type_id);

          // check if exist or not
          if (findLeaveTypeIndex >= 0) {
            // update leave
            used_leave[findMonthIndex].leaveType[findLeaveTypeIndex].leave += 1            
          } else {
            console.log(`leave type ${element?.leave_type_id} not found`);
          }
        } else {
          console.log(`Month ${currentMonth} not found`);
        }
      }
    });

    leaveInfo[0].used_leave = used_leave;
    
    
    const formObject = EmployeeFactory.leaveInfotoObject(leaveInfo);

    return formObject;
  }
}

module.exports = GetLeaveInformationEmpIdUseCase;