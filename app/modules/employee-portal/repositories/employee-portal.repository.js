const { pool, update } = require('../../../helper/queryHelper');
const { logger } = require('../../../infrastructure/logging/logger');

class EmployeePortalRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async aboutMe(employee_id) {
    try {
      const tableName = 'employees';
      const query = `
        SELECT 
          ${tableName}.phone,
          ${tableName}.alternative_phone,
          ${tableName}.personal_email,
          ${tableName}.email,
          ${tableName}.date_of_birth,
          ${tableName}.permanent_address,
          ${tableName}.permanent_city,
          ${tableName}.permanent_state,
          ${tableName}.permanent_country,
          ${tableName}.permanent_pincode,
          ${tableName}.permanent_location,
          ${tableName}.permanent_landmark,
          ${tableName}.present_address,
          ${tableName}.present_city,
          ${tableName}.present_state,
          ${tableName}.present_country,
          ${tableName}.present_pincode,
          ${tableName}.present_location,
          ${tableName}.present_landmark,
          ${tableName}.blood_group,
          ${tableName}.gender,
          ${tableName}.marital_status,
          ${tableName}.designation_id,
          ${tableName}.full_name,
          designations.designation_name AS designation_name
        FROM ${tableName}
        INNER JOIN designations
        ON ${tableName}.designation_id = designations.designation_id
        WHERE ${tableName}.employee_id = $1
        LIMIT 1`;

      const loan = await pool.query(query, [employee_id]);
      return loan.rows[0];
    } catch (error) {
      logger.error('Failed to find Employee details', { error: error.message });
      throw error;
    }
  }

  async jobDesciption(employee_id) {
    try {
      const tableName = 'employees';
      const query = `
        SELECT 
          ${tableName}.join_date,
          ${tableName}.employment_type,
          ${tableName}.employment_status,
          ${tableName}.provision_period_days,
          ${tableName}.shift_type,
          ${tableName}.department_id,
          ${tableName}.branch_id,
          ${tableName}.designation_id,
          ${tableName}.exit_date,
          designations.designation_name AS designation_name,
          departments.dept_name AS dept_name,
          org_branches.branch_name AS branch_name
        FROM ${tableName}
        INNER JOIN designations ON ${tableName}.designation_id = designations.designation_id
        INNER JOIN departments ON ${tableName}.department_id = departments.dept_id
        INNER JOIN org_branches ON ${tableName}.branch_id = org_branches.branch_id
        WHERE ${tableName}.employee_id = $1
        LIMIT 1`;

      const loan = await pool.query(query, [employee_id]);
      return loan.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async bankDetails(employee_id) {
    try {
      const tableName = 'employee_statutories';
      const query = `
        SELECT 
          bank_name,
          branch_name,
          account_number,
          ifsc_code
        FROM ${tableName}
        WHERE employee_id = $1
        LIMIT 1`;

      const loan = await pool.query(query, [employee_id]);
      return loan.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async nominee(employee_id) {
    try {
      const tableName = 'employee_nominee';
      const query = `
        SELECT 
         *
        FROM ${tableName}
        WHERE employee_id = $1
        LIMIT 1`;
      const nominee = await pool.query(query, [employee_id]);
      return nominee.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(payload, employee_id) {
    try {
      const columns = Object.keys(payload);
      const values = Object.values(payload);
      const conditionColumn = 'employee_id';
      const conditionValue = employee_id;
      const tableName = 'employees';

      const profile = await update(columns, values, tableName, conditionColumn, conditionValue)
      return profile
    } catch (error) {
      throw error;
    }
  }

  async holidayDetails(org_id) {
    try {
      const tableName = 'bank_holidays';
      const query = `
        SELECT 
         *
        FROM ${tableName}
        WHERE org_id = $1
      `;
      const holiday = await pool.query(query, [org_id]);
      return holiday.rows;
    } catch (error) {
      throw error;
    }
  }

  async createApplyLeave(leaveApplyData) {
    try {
      return await this.prisma.leave_requests.create({
        data: leaveApplyData
      });
    } catch (error) {
      logger.error('Failed to create Apply Leave', {
        error: error.message || error.error,
        leaveApplyData,
      });
    }
  }
  async esiAndEpfDetails(employee_id) {
    try {
      const tableName = 'employee_statutories';
      const rawQuery = `
        SELECT * FROM ${tableName} WHERE employee_id = ${employee_id}
      `;
      const result = await pool.query(rawQuery)
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
  async getAllKyc(employee_id) {
    try {
      const tableName = 'kyc_additional_info';
      const rawQuery = `
        SELECT * FROM ${tableName} WHERE employee_id = ${employee_id}
      `;
      const result = await pool.query(rawQuery)
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
  async createKyc(payload, employeeId, kycId) {
    try {
      const tableName = 'kyc_additional_info';
      const result = await pool.query(
        `
          INSERT INTO ${tableName} (employee_id, employee_statutory_id, employee_pay_and_kyc_id, document_type, document_number, attachment, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
        `,
        [
          employeeId,
          null,
          null,
          payload.document_type,
          payload.document_number,
          payload.attachment,
          'Pending',
        ]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async findDuplicateApplyLeave(orgId, employeeId, empType, startDate, endDate) {
    return this.prisma.leave_requests.findMany({
      where: {
        org_id: orgId,
        employee_id: employeeId,
        for_emp: empType,
        status: {
          not: 'rejected'
        },
        OR: [
          {
            AND: [
              {
                start_date: { gte: startDate }
              },
              {
                start_date: { lte: endDate }
              }
            ]
          },
          {
            AND: [
              {
                end_date: { gte: startDate }
              },
              {
                end_date: { lte: endDate }
              }
            ]
          }
        ]
    }
    });
  }

  async findEmployeeAllApplyLeave(orgId, employeeId, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;
    
    const applyLeave =  await this.prisma.leave_requests.findMany({
      where: {
        org_id: orgId,
        employee_id: employeeId
      },
      skip,
      take,
      orderBy: {
        request_id: 'desc',
      },
    });
    const totalRecords = await this.prisma.leave_requests.count({
      where: {
        org_id: orgId,
        employee_id: employeeId
      }
    });

    return {
      applyLeave,
      pagination: {
        page,
        pageSize,
        total: totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      }
    }  
  }

  async findEmployeeApplyLeaveById(requestId, orgId, employeeId) {
    return this.prisma.leave_requests.findMany({
      where: {
        request_id: requestId,
        org_id: orgId,
        employee_id: employeeId
      },
      include: {
        leave_request_details: true,
      },
    });
  }
  
  async getKyc(employeeId, kycId) {
    try {
      const tableName = 'kyc_additional_info';
      const rawQuery = `
        SELECT * FROM ${tableName} WHERE employee_id = ${employeeId} AND kyc_id = ${kycId} LIMIT 1
      `;
      const result = await pool.query(rawQuery)
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async updateKyc(payload, employeeId, kycId) {
    try {
      const tableName = 'kyc_additional_info';
      const result = await pool.query(
        `
          UPDATE ${tableName}
          SET 
            employee_id = $1,
            document_type = $2,
            document_number = $3,
            attachment = $4,
            status = $5
          WHERE kyc_id = $6
          RETURNING *;
        `,
        [
          employeeId,
          payload.document_type,
          payload.document_number,
          payload.attachment,
          'Pending',
          kycId,
        ]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  async getAllLoans(employeeId) {
    try {
      const tableName = 'loans';
      const rawQuery = `
        SELECT * FROM ${tableName} WHERE employee_id = ${employeeId}
      `;
      const result = await pool.query(rawQuery)
      return result.rows[0];
    } catch (error) {
      throw e
    }
  }
}

module.exports = EmployeePortalRepository;
