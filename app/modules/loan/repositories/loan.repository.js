const { insert, find, pool, update } = require('../../../helper/queryHelper');
const { logger } = require('../../../infrastructure/logging/logger');

class LoanRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async create(loanData) {
    try {
      const tableName = 'loans';
      const columns = Object.keys(loanData);
      const values = Object.values(loanData);
      const loan = await insert(columns, values, tableName);

      return loan;

    } catch (error) {
      logger.error('Failed to create Loan', { error: error.message });
      throw error;
    }
  }


  async list(orgId, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      const query = `
      SELECT 
        loans.loan_id,
        loans.org_id,
        loans.employee_id,
        loans.gross_salary,
        loans.loan_amount,
        loans.deduction_type,
        loans.tenure,
        loans.monthly_deduction,
        loans.loan_issue_date,
        loans.loan_deduction_date,
        jsonb_build_object(
            'first_name', employees.first_name,
            'last_name', employees.last_name,
            'full_name', employees.full_name,
            'employee_code', employees.employee_code,
            'department', 
                (SELECT dept_name FROM departments WHERE dept_id = employees.department_id),
            'designation', 
                (SELECT designation_name FROM designations WHERE designation_id = employees.designation_id),
            'employment_type', employees.employment_type,
            'age', EXTRACT(YEAR FROM age(employees.date_of_birth))
        ) AS employees
      FROM loans INNER JOIN employees ON employees.employee_id = loans.employee_id WHERE loans.org_id = $1 LIMIT $2 OFFSET $3`;
      const loan = await pool.query(query, [orgId, limit, offset]);
  
      const countQuery = `SELECT COUNT(*) FROM loans WHERE org_id = $1`;
      const countResult = await pool.query(countQuery, [orgId]);
  
      return {
        loans: loan.rows,
        count:parseInt(countResult.rows[0].count, 10)

      };
  
    } catch (error) {
      logger.error('Failed to fetch Loan', { error: error.message });
      throw error;
    }
  }
  


  async findOne(orgId, loanId) {
    try {
      const tableName = 'loans';
      const loan = await pool.query(`SELECT * FROM  ${tableName} WHERE org_id = ${orgId} AND loan_id = ${loanId} LIMIT 1`)
      return loan.rows[0];
    } catch (error) {
      logger.error('Failed to find Loan', { error: error.message });
      throw error;
    }
  }

  async update(loanData, loanId) {
    try {
      const tableName = 'loans';
      console.log(loanData, "++");
      
      const conditionColumn = 'loan_id';
      const columns = Object.keys(loanData);
      const values = Object.values(loanData);
      const pay = await update(columns, values, tableName, conditionColumn, loanId);
      return pay;
    } catch (error) {
      logger.error('Failed to update loan', { error: error.message });
      throw error;
    }
  }
}

module.exports = LoanRepository;
