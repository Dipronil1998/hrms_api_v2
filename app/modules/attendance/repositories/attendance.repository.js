const { logger } = require('../../../infrastructure/logging/logger');

class AttendanceRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async findAllHoliday(orgId) {
    return await this.prisma.bank_holidays.findMany({
      where: {
        OR: [
          { org_id: orgId },
          { org_id: null }
        ]
      }
    });
  }

  async findEmployeeByIds(orgId, userId, startDate, endDate, employeeIds) {
    try {
      return await this.prisma.employees.findMany({
        where: {
          org_id: orgId,
          status: 'active',
          OR: [
            { join_date: { lte: startDate } },
            { join_date: { lte: endDate } }
          ],
          user_id: {
            not: userId
          },
          employee_id: { in: employeeIds}
        },
        include: {
          employee_benefits: true,
          exit_formalities: true
        }
      })
    } catch (error) {
      throw error;
    }
  }

  async findEmployee(orgId, userId, startDate, endDate) {
    try {
      return await this.prisma.employees.findMany({
        where: {
          org_id: orgId,
          status: 'active',
          OR: [
            { join_date: { lte: startDate } },
            { join_date: { lte: endDate } }
          ],
          user_id: {
            not: userId
          }
        },
        include: {
          employee_benefits: true,
          exit_formalities: true,
          leave_requests: {
            where: {
              status: 'approved',
              start_date: {
                gte: startDate, // greater than or equal to startDate
              },
              end_date: {
                lte: endDate, // less than or equal to endDate
              }
            },
            include: {
              leave_request_details: {
                include: {
                  leave_types: true
                }
              }
            }
          },
        }
      });
    } catch (error) {
      throw error;
    }
  }
  

  async findEmployeeByEmpCode(empCode, orgId) {
    try {
      console.log(empCode, orgId);
      
      return await this.prisma.employees.findMany({
        where: {
          org_id: orgId,
          OR: [
            { employee_code: empCode },
            { employee_id: Number(empCode) }
          ],
        },
      });
    } catch (error) {
      throw new Error(`Error in findEmployeeByEmpCode: ${error.message}`);
    }
  }

  async saveAttendanceData(data) {
    return await this.prisma.attendance.createMany({ data });
  }

  async findWeeklyHolidayType(orgId) {
    return await this.prisma.org_benefit.findFirst({
      where: {
        org_id: orgId
      }
    })
  }

  async findAllWeeklyHoliday(orgId, empId) {
    return await this.prisma.weekly_holidays.findMany({
      where: {
        org_id: orgId,
        employee_id: empId || null
      }
    })
  }
  
  async deleteAttendanceData(orgId, startDate, endDate) {
    try {
      await this.prisma.attendance.deleteMany({
        where: {
          org_id: orgId,
          date: {
            gte: startDate, 
            lte: endDate,   
          },
        },
      });
      console.log(`Deleted attendance data for org_id: ${orgId} from ${startDate} to ${endDate}`);
    } catch (error) {
      console.error("Error deleting attendance data:", error.message);
      throw new Error("Failed to delete attendance data");
    }
  }
  
  async countPresentDays(empId, startDate, endDate){
    const count =  await this.prisma.attendance.count({
      where: {
        employee_id: empId,
        date: {
          gte: startDate, 
          lte: endDate,   
        },
        status: {
          in: ['P', 'p'], 
        },
      },
    });

    return count
  }
  
  async countWeeklyOff(empId, startDate, endDate){
    const count =  await this.prisma.attendance.count({
      where: {
        employee_id: empId,
        date: {
          gte: startDate, 
          lte: endDate,   
        },
        status: {
          in: ['WF', 'wf'], 
        },
      },
    });

    return count
  }

  async countLeaveWithOutPay(empId, startDate, endDate){
    const count =  await this.prisma.attendance.count({
      where: {
        employee_id: empId,
        date: {
          gte: startDate, 
          lte: endDate,   
        },
        status: {
          in: ['LOP', 'lop','LWP', 'lwp'], 
        },
      },
    });

    return count;
  }

  async findEmployees(orgId, userId, startDate, endDate, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;
  
    const skip = (page - 1) * pageSize;
    const take = pageSize;
  
    try {
      const searchCondition = queryParams.search
        ? {
            OR: [
              { first_name: { contains: queryParams.search, mode: 'insensitive' } },
              { last_name: { contains: queryParams.search, mode: 'insensitive' } },
            ],
          }
        : {};

      const employees = await this.prisma.employees.findMany({
        where: {
          org_id: orgId,
          status: 'active',
          OR: [
            { join_date: { lte: startDate } },
            { join_date: { lte: endDate } },
          ],
          user_id: {
            not: userId,
          },
          ...searchCondition
        },
        include: {
          leave_requests: {
            where: {
              status: 'approved',
              start_date: {
                gte: startDate, // greater than or equal to startDate
              },
              end_date: {
                lte: endDate, // less than or equal to endDate
              },
            },
            include: {
              leave_request_details: {
                include: {
                  leave_types: true,
                },
              },
            },
          },
        },
        skip,
        take,
      });
  
      const totalRecords = await this.prisma.employees.count({
        where: {
          org_id: orgId,
          status: 'active',
          OR: [
            { join_date: { lte: startDate } },
            { join_date: { lte: endDate } },
          ],
          user_id: {
            not: userId,
          },
          ...searchCondition,
        },
      });
  
      return {
        employees,
        pagination: {
          page,
          pageSize,
          total: totalRecords,
          totalPages: Math.ceil(totalRecords / pageSize),
        },
      };
    } catch (error) {
      throw error;
    }
  }

  async findAllEmployeeAttendance(orgId, empId, startDate, endDate) {
    return await this.prisma.attendance.findMany({
      where: {
        org_id: orgId,
        employee_id: empId,
        date: {
          gte: startDate,
          lte: endDate
        }
      }
    })
  }

  async findLeaveType() {
    return await this.prisma.leave_types.findMany();
  }

  async createApprovedAttendance(approveAttendanceData) {
    try {
      return await this.prisma.monthly_attendance.createMany({ data: approveAttendanceData })
    } catch (error) {
      logger.error('Failed to Approve Attendance', {
        error: error.message || error.error,
        approveAttendanceData,
      });
      throw error;
    }
  }

  async findDuplicateApproveAttendance(orgId, month, year) {
    return await this.prisma.monthly_attendance.findMany({
      where: {
        org_id: orgId,
        month,
        year,
        is_approve: true
      },
      include: {
        employees: {
          select: {
            first_name: true,
            last_name: true,
          },
        }, 
      },
    })
  }

  async findPreApproveAttendance(orgId, month, year) {
    return await this.prisma.monthly_attendance.findMany({
      where: {
        org_id: orgId,
        month,
        year,
        is_approve: false
      },
      include: {
        employees: {
          select: {
            first_name: true,
            last_name: true,
          },
        }, 
      },
    })
  }

  async approveAttendance(orgId, month, year) {
    return await this.prisma.monthly_attendance.updateMany({
      where: {
        org_id: orgId,
        month,
        year,
        is_approve: false
      },
      data: {
        is_approve: true
      }
    })
    
  }
  
  async findApproveAttendance(orgId, month, year, queryParams) {
    const page = parseInt(queryParams?.page) || 1;
    const pageSize = parseInt(queryParams?.pageSize) || 10;
  
    const skip = (page - 1) * pageSize;
    const take = pageSize;
  
    try {
      const searchCondition = queryParams.search
      ? (() => {
          const searchTerms = queryParams.search.split(" ").map(term => term.trim());

          if (searchTerms.length === 2) {
            const [firstNameTerm, lastNameTerm] = searchTerms;

            return {
              employees: {
                AND: [
                  { first_name: { contains: firstNameTerm, mode: "insensitive" } },
                  { last_name: { contains: lastNameTerm, mode: "insensitive" } }
                ]
              }
            };
          } else {
            return {
              employees: {
                OR: searchTerms.map(term => ({
                  OR: [
                    { first_name: { contains: term, mode: "insensitive" } },
                    { last_name: { contains: term, mode: "insensitive" } },
                    { employee_code: { contains: term, mode: "insensitive" } }
                  ]
                }))
              }
            };
          }
        })()
      : {};



      const attendanceRecords = await this.prisma.monthly_attendance.findMany({
        where: {
          org_id: orgId,
          month,
          year,
          ...searchCondition
        },
        include: {
          employees: {
            select: {
              first_name: true,
              last_name: true,
              employee_code: true,
              join_date: true,
              exit_formalities: true
            },
          },
        },
        skip,
        take,
        orderBy: {
          employees: {employee_code: 'asc'}, 
        },
      });
      console.log(attendanceRecords,"attendanceRecords")
      const totalRecords = await this.prisma.monthly_attendance.count({
        where: {
          org_id: orgId,
          month,
          year,
          ...searchCondition
        },
      });
  
      return {
        attendanceRecords,
        pagination: {
          page,
          pageSize,
          total: totalRecords,
          totalPages: Math.ceil(totalRecords / pageSize),
        },
      };
    } catch (error) {
      throw error;
    }
  }
  
  
  async createAttendance(data) {
    try {
      return await this.prisma.attendance.createMany({ data: data })
    } catch (error) {
      logger.error('Failed to create Attendance', {
        error: error.message || error.error,
        data,
      });
      throw error;
    }
  }

  async findDuplicateAttendance(orgId, startDate, endDate) {
    return await this.prisma.attendance.findMany({
      where: {
        org_id: orgId,
        date: {
          gte: startDate, 
          lte: endDate,   
        }
      }
    })
  }

  async findOt(orgId, empId, startDate, endDate) {
    return await this.prisma.$queryRaw`
    select
      o.employee_id,
      floor(sum(coalesce(o."hour", 0) * 60 + coalesce(o."minute", 0)) / 60)::int as total_hour,
      mod(sum(coalesce(o."hour", 0) * 60 + coalesce(o."minute", 0)),
      60)::int as total_minute
    from
      ots o
    where
      o.org_id = ${orgId}
      and o."date" >= ${startDate}::DATE
      and o."date" <= ${endDate}::DATE
      and o.employee_id = ${empId}
      and o.is_approve = ${true}
    group by
      o.employee_id`
  }

  async findSalary(orgId, month, year) {
    return await this.prisma.salary.findMany({
      where: {
        org_id: orgId,
        month,
        year
      }
    });
  }

  async deleteApproveAttendance(orgId, month, year) {
    try {
      const approveAttendance = await this.prisma.monthly_attendance.deleteMany({
        where: {
          org_id: orgId,
          month,
          year
        }
      });
      return approveAttendance;
    } catch (error) {
      logger.error('Failed to delete Approve Attendance', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async deleteAttendance(orgId, startDate, endDate) {
    try {
      const attendance = await this.prisma.attendance.deleteMany({
        where: {
          org_id: orgId,
          date: {
            gte: startDate, 
            lte: endDate,   
          }
        }
      });
      return attendance;
    } catch (error) {
      logger.error('Failed to delete Attendance', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async findEmployeeType(empId){
    const result = await this.prisma.employee_benefits.findFirst({
      where: { employee_id: empId },
      select: { salary_type: true, wages_day: true }
    });

    return result;
  }

  async findEmployeeOne(empId){
    const result = await this.prisma.employees.findFirst({
      where: { employee_id: Number(empId) },
      select: { first_name: true, last_name: true, employee_code: true }
    });

    return result;
  }
}

module.exports = AttendanceRepository;