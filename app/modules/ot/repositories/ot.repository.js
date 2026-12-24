const { logger } = require('../../../infrastructure/logging/logger');

class OtRepository {
  constructor({ databasePg,prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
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
        }
      });
    } catch (error) {
      throw error;
    }
  }

  async findEmployeeByEmpCode(empCode, orgId) {
    try {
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

  async deleteOtData(orgId, startDate, endDate) {
    try {
      return await this.prisma.ots.deleteMany({
        where: {
          org_id: orgId,
          date: {
            gte: startDate, 
            lte: endDate,   
          },
        },
      });
    } catch (error) {
      throw new Error("Failed to delete ot data");
    }
  }

  async saveOtData(data) {
    try {
      const ot = await this.prisma.ots.createMany({ data });
      return ot;
    } catch (error) {
      logger.error('Failed to create Ot', {
        error: error.message || error.error,
        data,
      });
      throw error;
    }
  }

  async create(orgId, otData) {
    try {
      const ot = await this.prisma.ots.create({
        data : {
          org_id: orgId,
          employee_id: Number(otData.empId),
          hour: Number(otData.hour) || 0,
          minute: Number(otData.minute) || 0,
          date: new Date(otData.date)
        },
      });
      return ot;
    } catch (error) {
      logger.error('Failed to create Ot', {
        error: error.message || error.error,
        otData,
      });
      throw error;
    }
  }

  async findAll(orgId, startDate, endDate, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const otInfo = await this.prisma.$queryRaw`
      select
        o.org_id,
        o.employee_id,
        concat(e.first_name,' ', e.last_name) as emp_name, 
        d.dept_name,
        floor(sum(coalesce(o."hour", 0) * 60 + coalesce(o."minute", 0)) / 60)::int as total_hour,
        mod(sum(coalesce(o."hour", 0) * 60 + coalesce(o."minute", 0)),
        60)::int as total_minute,
        o.is_approve
      from
        ots o
      left join employees e on
        o.employee_id = e.employee_id
      left join departments d on
        e.department_id = d.dept_id
      where
        o.org_id = ${orgId} 
        and o."date" >= ${startDate}::DATE
        and o."date" <= ${endDate}::DATE
      group by
        o.employee_id,
        o.org_id,
        o.is_approve,
        d.dept_name,
        e.employee_id
      order by e.employee_id desc
      limit ${take} offset ${skip}`;

    // Query for total record count
    const totalRecords = await this.prisma.$queryRaw`
      select
        count(distinct (o.employee_id)) as total
      from
        ots o
      where
        o.org_id = ${orgId} 
        and o."date" >= ${startDate}::DATE
        and o."date" <= ${endDate}::DATE`;

    return {
      otInfo,
      pagination: {
        page,
        pageSize,
        total: Number(totalRecords[0].total),
        totalPages: Math.ceil(Number(totalRecords[0].total) / pageSize)
      }
    }
  }

  async findDuplicateApproveOt(orgId, startDate, endDate) {
    return await this.prisma.ots.findMany({
      where: {
        org_id: orgId,
        date: {
          gte: startDate,
          lte: endDate 
        },
        is_approve: true
      }
    })
  }

  async approveOt(orgId, startDate, endDate) {
    return await this.prisma.ots.updateMany({
      where: {
        org_id: orgId,
        date: {
          gte: startDate,
          lte: endDate
        },
        is_approve: false
      },
      data: {
        is_approve: true
      }
    })
  }

  async findMonthlyAttendance(orgId, month, year) {
    return await this.prisma.monthly_attendance.findMany({
      where: {
        org_id: orgId,
        month,
        year,
        is_approve: true
      }
    })
  }

  async findOt(orgId, startDate, endDate) {
    return await this.prisma.ots.findMany({
      where: {
        org_id: orgId,
        date: {
          gte: startDate, 
          lte: endDate,   
        },
      }
    })
  }
}

module.exports = OtRepository;
