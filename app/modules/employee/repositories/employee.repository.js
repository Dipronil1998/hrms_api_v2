// const Employee = require('../entities/employee.entity');
const { logger } = require('../../../infrastructure/logging/logger');
const { insert, update, find, pool } = require('../../../helper/queryHelper');
const { where } = require('sequelize');
const { equal } = require('joi');

class EmployeeRepository {
  constructor({ databasePg, prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async create(employeeData) {
    try {
      console.log(employeeData, "employeeDataemployeeData");
      const currentYear = new Date().getFullYear();
      const employee = await this.prisma.employees.create({
        data: {
          users: employeeData.user_id
            ? { connect: { user_id: Number(employeeData.user_id) } }
            : undefined,
          organizations: employeeData.org_id
            ? { connect: { org_id: Number(employeeData.org_id) } }
            : undefined,
          employee_code: employeeData?.employee_code,
          first_name: employeeData.first_name,
          last_name: employeeData.last_name,
          full_name: employeeData.full_name,
          date_of_birth: employeeData.date_of_birth,
          gender: employeeData.gender,
          blood_group: employeeData.blood_group,
          marital_status: employeeData.marital_status == "" ? null : employeeData.marital_status,
          join_date: employeeData.join_date,
          exit_date: employeeData.exit_date ? employeeData.exit_date : null,
          status: employeeData.status,
          is_new_hire: false,
          phone: employeeData.phone ? String(employeeData.phone) : null,
          alternative_phone: employeeData.alternative_phone ? String(employeeData.alternative_phone) : null,
          email: employeeData.email,
          employment_type: employeeData.employment_type,
          employment_status: null,
          provision_period_days: employeeData.provision_period_days,
          contract_start: employeeData.contract_start ? employeeData.contract_start : null,
          contract_end: employeeData.contract_end ? employeeData.contract_end : null,
          // contract_amount: employeeData.contract_amount,
          guardian_name: employeeData.guardian_name,
          guardian_relationship: employeeData.guardian_relationship,
          is_same_permanent: employeeData.is_same_permanent,
          permanent_address: employeeData.permanent_address,
          permanent_city: employeeData.permanent_city,
          permanent_state: employeeData.permanent_state ||null,
          permanent_country: employeeData.permanent_country,
          permanent_pincode: employeeData.permanent_pincode,
          permanent_location: employeeData.permanent_location,
          permanent_landmark: employeeData.permanent_landmark,
          present_address: employeeData.present_address,
          present_city: employeeData.present_city,
          present_state: employeeData.present_state || null,
          present_country: employeeData.present_country,
          present_pincode: employeeData.present_pincode,
          present_location: employeeData.present_location,
          present_landmark: employeeData.present_landmark,
          branch_id: employeeData.branch_id,
          // department_id: employeeData.department_id,
          departments: employeeData.department_id
            ? { connect: { dept_id: Number(employeeData.department_id) } }
            : undefined,
          designations: employeeData.designation_id
            ? { connect: { designation_id: Number(employeeData.designation_id) } }
            : undefined,
          shift_type: employeeData.shift_type || null,
          salary_type: employeeData.salary_type || null,
          personal_email: employeeData.personal_email || null,
          employee_image: employeeData.employee_image || null
        },
      });
      console.log(employee, "orgLeavePolicy=");

      const checkEmployeeLeave = await pool.query(
        `SELECT * FROM leave_balances WHERE employee_id = ${employee?.employee_id} AND year = ${currentYear} AND org_id = ${employeeData.org_id}`
      );
      console.log(checkEmployeeLeave, "orgLeavePolicy==");

      if (checkEmployeeLeave.rowCount === 0) {
        const orgLeavePolicy = await pool.query(
          `SELECT * FROM org_leave_policies WHERE org_id = $1 AND (for_emp = $2 OR for_emp IS NULL)`,
          [employeeData.org_id, employee?.employment_type]
        );

        console.log(orgLeavePolicy, "orgLeavePolicy===", orgLeavePolicy.rows);

        for (let index = 0; index < orgLeavePolicy.rows.length; index++) {
          const element = orgLeavePolicy.rows[index];
          console.log(element, "element=");
          await pool.query(
            `INSERT INTO leave_balances (
                employee_id, 
                leave_type_id, 
                year, 
                total_leaves, 
                used_leaves, 
                org_id, 
                cf_leaves, 
                cf_year, 
                leaves, 
                for_emp
              ) 
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [
              employee?.employee_id,
              element?.leave_type_id,
              new Date().getFullYear(),
              element?.leave_days || 0,
              null,
              employeeData.org_id,
              null,
              null,
              element?.leave_days,
              element?.for_emp || employee?.employment_type
            ]
          );
        }
      }

      return employee;
    } catch (error) {
      logger.error('Failed to create employee', { error: error.message, employeeData });
      throw new Error('Failed to create employee');
    }
  }

  async update(employeeData, id) {
    try {

      const employee = await this.prisma.employees.update({
        where: { employee_id: Number(id) },
        data: {
          // users: employeeData.user_id
          //   ? { connect: { user_id: Number(employeeData.user_id) } }
          //   : undefined,
          organizations: employeeData.org_id
            ? { connect: { org_id: Number(employeeData.org_id) } }
            : undefined,
          employee_code: employeeData?.employee_code,
          first_name: employeeData.first_name,
          last_name: employeeData.last_name,
          full_name: employeeData.full_name,
          date_of_birth: employeeData.date_of_birth,
          gender: employeeData.gender,
          blood_group: employeeData.blood_group,
          marital_status:  employeeData.marital_status == "" ? null : employeeData.marital_status,
          join_date: employeeData.join_date,
          exit_date: employeeData.exit_date ? employeeData.exit_date : null,
          status: employeeData.status,
          is_new_hire: false,
          phone: employeeData.phone ? String(employeeData.phone) : null,
          alternative_phone: employeeData.alternative_phone ? String(employeeData.alternative_phone) : null,
          email: employeeData.email,
          employment_type: employeeData.employment_type,
          employment_status: null,
          provision_period_days: employeeData.provision_period_days,
          contract_start: employeeData.contract_start ? employeeData.contract_start : null,
          contract_end: employeeData.contract_end ? employeeData.contract_end : null,
          // contract_amount: employeeData.contract_amount,
          guardian_name: employeeData.guardian_name,
          guardian_relationship: employeeData.guardian_relationship,
          is_same_permanent: employeeData.is_same_permanent,
          permanent_address: employeeData.permanent_address,
          permanent_city: employeeData.permanent_city,
          permanent_state: employeeData.permanent_state || null,
          permanent_country: employeeData.permanent_country,
          permanent_pincode: employeeData.permanent_pincode,
          permanent_location: employeeData.permanent_location,
          permanent_landmark: employeeData.permanent_landmark,
          present_address: employeeData.present_address,
          present_city: employeeData.present_city,
          present_state: employeeData.present_state || null,
          present_country: employeeData.present_country,
          present_pincode: employeeData.present_pincode,
          present_location: employeeData.present_location,
          present_landmark: employeeData.present_landmark,
          branch_id: employeeData.branch_id,
          departments: employeeData.department_id
            ? { connect: { dept_id: Number(employeeData.department_id) } }
            : undefined,
          designations: employeeData.designation_id
            ? { connect: { designation_id: Number(employeeData.designation_id) } }
            : undefined,
          shift_type: employeeData.shift_type || null,
          salary_type: employeeData.salary_type || null,
          personal_email: employeeData.personal_email || null,
          ...(employeeData?.employee_image && { employee_image: employeeData.employee_image })
          // employee_image:employeeData.employee_image||null
        },
      });

      return employee;
    } catch (error) {
      logger.error('Failed to update employee', { error: error.message, employeeData });
      throw new Error('Failed to update employee');
    }
  }

  async findById(orgId, empId) {
    try {
      const employee = await this.prisma.employees.findFirst({
        where: {
          org_id: orgId,
          employee_id: Number(empId),
        },
        // select: {
        //   first_name: true,    // Ensure these field names match your schema
        //   departments: {
        //     select: {
        //       dept_name: true   // Make sure this matches your schema for the related model
        //     }
        //   }
        // }
      });

      return employee;
    } catch (error) {
      logger.error('Failed to find employee', { error: error.message, employeeId: empId });
      throw new Error('Failed to find employee');
    }
  }

  async getById(id) {
    try {
      const employee = await this.db.findOne('employees', {
        where: { employee_id: id },
      });

      return employee;
    } catch (error) {
      logger.error('Failed to find employee', { error: error.message, employeeId: empId });
      throw new Error('Failed to find employee');
    }
  }

  async getEmployeeInfoByEmail(orgId, email, excludeEmployeeId = null) {
    try {
      const whereClause = {
        org_id: orgId,
        email: email,
        ...(excludeEmployeeId && { employee_id: { not: Number(excludeEmployeeId) } }),
      };

      const employee = await this.prisma.employees.findFirst({
        where: whereClause,
      });

      return employee;
    } catch (error) {
      logger.error('Failed to find employee by email', { error: error.message });
      throw new Error('Failed to find employee by email');
    }
  }


  async getEmployeeInfoByPhone(orgId, phone, excludeEmployeeId = null) {
    try {
      const whereClause = {
        org_id: orgId,
        phone: String(phone),
        ...(excludeEmployeeId && { employee_id: { not: Number(excludeEmployeeId) } }),
      };

      const employee = await this.prisma.employees.findFirst({
        where: whereClause,
      });

      return employee;
    } catch (error) {
      logger.error('Failed to find employee by phone', { error: error.message });
      throw new Error('Failed to find employee by phone');
    }
  }

  async createNominee(nomineeData) {
    try {
      const nominee = await this.prisma.employee_nominee.create({
        data: {
          employees: {
            connect: { employee_id: nomineeData.emp_id },
          },
          // employeeId: nomineeData.emp_id,
          name: nomineeData.name,
          relationship: nomineeData.relationship,
          date_of_birth: nomineeData.date_of_birth,
          aadhar_no: nomineeData.aadhar_no,
          contact_no: nomineeData.contact_no,
          percentage_of_benefit: nomineeData.percentage_of_benefit,
          address: nomineeData.address,
          employee_nominee_file: nomineeData.employee_nominee_file || null,
          bank_name: nomineeData.bank_name,
          account_number: nomineeData.account_number,
          ifcs: nomineeData.ifcs,
        },
      });
      return nominee;
    } catch (error) {
      logger.error('Failed to create nominee', { error: error.message, nomineeData });
      throw new Error('Failed to create nominee');
    }
  }

  async createFamily(familyData) {
    try {
      console.log(familyData, "familyDatafamilyDatafamilyDatafamilyDatafamilyData");

      const familyMember = await prisma.employee_family.create({
        data: {
          employees: {
            connect: { employee_id: familyData.emp_id },
          },
          // employeeId: familyData.emp_id,
          name: familyData.name,
          relationship: familyData.relationship,
          date_of_birth: familyData.date_of_birth,
          is_depend_on_family: familyData.is_depend_on_family,
          contact_no: familyData.contact_no,
          address: familyData.address,
          employee_family_file: familyData.employee_family_file
        },
      });
      return familyMember;
    } catch (error) {
      console.log(error, "eeeee");

      logger.error('Failed to create family member', { error: error.message, familyData });
      throw new Error('Failed to create family member');
    }
  }

  async createBenefit(benefitData) {
    try {
      // console.log(this.prisma, "benefitData=", benefitData, typeof (benefitData.ctcSalary));

      // return
      const [benefit, empAllowance] = await prisma.$transaction(async (prisma) => {
        // Create the employee benefits record
        const benefit = await prisma.employee_benefits.create({
          data: {
            // employee_id: benefitData.emp_id,
            employees: {
              connect: { employee_id: benefitData.emp_id },
            },
            salary_type: benefitData.salaryType,
            salary_known: benefitData.salaryKnown,
            basic_salary: benefitData.basicSalary,
            gross_salary: benefitData.grossSalary,
            basic_percentage: benefitData.basicPercentage,
            wages_type: benefitData.wagesType,
            wages_rate: benefitData.wagesRate,
            wages_payment_mode: benefitData.wagesPaymentMode,
            wages_day: benefitData.wagesDay,
            payment_mode: benefitData.paymentMode,
            ot_rate: benefitData.otRate,
            labour_welfare_fund: benefitData.labourWelfareFund,
            ctc_salary: benefitData.ctcSalary,
            // org_id: benefitData.org_id
            organizations: {
              connect: { org_id: benefitData.org_id },
            }
          }
        });

        // Create employee allowances
        const empAllowance = await prisma.employee_allowences.createMany({
          data: benefitData.employeeAllowance, // Pass an array of allowance objects
        });

        // Create employee weekly holidays
        // const empWeeklyOff = await prisma.employee_weekly_holidays.create({
        //   data: benefitData.employeeWeeklyHoliday, // Pass an array of holiday objects
        // });

        return [benefit, empAllowance];
      });
      // return [benefit, empAllowance, empWeeklyOff]
      return benefit
    } catch (error) {
      console.log(error, "eeeee");

      logger.error('Failed to create benefit data', { error: error.message, benefitData });
      throw new Error('Failed to create benefit data');
    }
  }

  async updateFamily(familyData) {
    try {
      const updatedFamilyMember = await prisma.employee_family.update({
        where: {
          family_id: familyData.family_id,
        },
        data: {
          name: familyData.name,
          relationship: familyData.relationship,
          date_of_birth: familyData.date_of_birth,
          is_depend_on_family: familyData.is_depend_on_family,
          contact_no: familyData.contact_no,
          address: familyData.address,
          // attachment: familyData.attachment
          employee_family_file: familyData.employee_family_file

        },
      });

      return updatedFamilyMember;
    } catch (error) {
      console.error('Failed to update family member:', error);
      logger.error('Failed to update family member', { error: error.message, familyData });
      throw new Error('Failed to update family member');
    }
  }

  async updateNominee(nomineeData) {
    try {
      const updatedNominee = await prisma.employee_nominee.update({
        where: {
          nominee_id: nomineeData.nominee_id,
        },
        data: {
          name: nomineeData.name,
          relationship: nomineeData.relationship,
          date_of_birth: nomineeData.date_of_birth,
          aadhar_no: nomineeData.aadhar_no,
          contact_no: nomineeData.contact_no,
          percentage_of_benefit: nomineeData.percentage_of_benefit,
          address: nomineeData.address,
          employee_nominee_file: nomineeData.employee_nominee_file || null,
          bank_name: nomineeData.bank_name,
          account_number: nomineeData.account_number,
          ifcs: nomineeData.ifcs,
        },
      });

      return updatedNominee;
    } catch (error) {
      console.log(error);

      logger.error('Failed to update nominee', { error: error.message, nomineeData });
      throw new Error('Failed to update nominee');
    }
  }

  async createStatutory(statutoryData) {
    try {

      const statutory = await prisma.employee_statutories.create({
        data: {
          esi_availability: statutoryData.esi_availability,
          esic_insurance_number: statutoryData.esic_insurance_number,
          esic_registration_date: statutoryData.esic_registration_date ? new Date(statutoryData.esic_registration_date) : null,
          esic_card_attachment: statutoryData.esic_card_attachment,
          epf_availability: statutoryData.epf_availability,
          member_payroll: statutoryData.member_payroll,
          epf_id_ac_no: statutoryData.epf_id_ac_no,
          uan_no: statutoryData.uan_no,
          ppo_no: statutoryData.ppo_no || null,
          employee_contribution: statutoryData.employee_contribution,
          retired_govt_employee: statutoryData.retired_govt_employee,
          epf_registration_date: statutoryData.epf_registration_date ? new Date(statutoryData.epf_registration_date) : null,
          epf_uan_attachment: statutoryData.epf_uan_attachment,
          bank_name: statutoryData.bank_name,
          branch_name: statutoryData.branch_name,
          account_number: statutoryData.account_number,
          ifsc_code: statutoryData.ifsc_code,
          // employee_id: statutoryData.employee_id
          employees: {
            connect: { employee_id: statutoryData.emp_id }
          }
        }
      });

      for (let index = 0; index < statutoryData?.kyc_additional_info?.length; index++) {
        const element = statutoryData?.kyc_additional_info[index];

        await pool.query(
          `
            INSERT INTO kyc_additional_info (employee_id, employee_statutory_id, employee_pay_and_kyc_id, document_type, document_number, attachment, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
          `,
          [
            statutoryData.emp_id,
            statutory.employee_statutory_id,
            null,
            element.document_type,
            element.document_number,
            element.attachment,
            'Approved',
          ]
        );



        // await this.prisma.kyc_additional_info.create({
        //   employee_id:statutoryData.emp_id,
        //   employee_statutory_id:statutory.employee_statutory_id,
        //   employee_pay_and_kyc_id:null,
        //   document_type:element.document_type,
        //   document_number:element.document_number,
        //   attachment:element.attachment,
        //   status:'Approved'
        // })
      }

      return statutory;
    } catch (error) {
      console.log(error, "=");

      throw new Error('Failed to create Statutory');
    }

  }

  async updateStatutory(statutoryData) {
    try {

      const updateStatutorys = await prisma.employee_statutories.update({
        where: {
          employee_statutory_id: statutoryData.employee_statutory_id,
        },
        data: {
          esi_availability: statutoryData.esi_availability,
          esic_insurance_number: statutoryData.esic_insurance_number,
          // esic_registration_date: statutoryData.esic_registration_date,
          esic_card_attachment: statutoryData.esic_card_attachment,
          // esic_registration_date: new Date(statutoryData.esic_registration_date),
          esic_registration_date: statutoryData.esic_registration_date ? new Date(statutoryData.esic_registration_date) : null,
          epf_availability: statutoryData.epf_availability,
          member_payroll: statutoryData.member_payroll,
          epf_id_ac_no: statutoryData.epf_id_ac_no,
          uan_no: statutoryData.uan_no,
          ppo_no: statutoryData.ppo_no,
          employee_contribution: statutoryData.employee_contribution,
          retired_govt_employee: statutoryData.retired_govt_employee,
          // epf_registration_date: statutoryData.epf_registration_date,
          // epf_registration_date: new Date(statutoryData.epf_registration_date),
          epf_registration_date: statutoryData.epf_registration_date ? new Date(statutoryData.epf_registration_date) : null,
          epf_uan_attachment: statutoryData.epf_uan_attachment,
          bank_name: statutoryData.bank_name,
          branch_name: statutoryData.branch_name,
          account_number: statutoryData.account_number,
          ifsc_code: statutoryData.ifsc_code
        }
      })

      console.log(updateStatutorys);

      for (let index = 0; index < statutoryData?.kyc_additional_info?.length; index++) {
        const element = statutoryData?.kyc_additional_info[index];


        if (element?.kyc_id) {
          await pool.query(
            `
              UPDATE kyc_additional_info
              SET 
                employee_id = $1,
                employee_statutory_id = $2,
                employee_pay_and_kyc_id = $3,
                document_type = $4,
                document_number = $5,
                attachment = $6,
                status = $7
              WHERE kyc_id = $8
            `,
            [
              statutoryData.emp_id,
              updateStatutorys.employee_statutory_id,
              null,
              element.document_type,
              element.document_number,
              element.attachment,
              'Approved',
              element.kyc_id
            ]
          );
        } else {
          await pool.query(
            `
              INSERT INTO kyc_additional_info (employee_id, employee_statutory_id, employee_pay_and_kyc_id, document_type, document_number, attachment, status)
              VALUES ($1, $2, $3, $4, $5, $6, $7)
            `,
            [
              statutoryData.emp_id,
              updateStatutorys.employee_statutory_id,
              null,
              element.document_type,
              element.document_number,
              element.attachment,
              'Approved',
            ]
          );
        }

      }
      return updateStatutorys;
    } catch (error) {
      throw new Error('Failed to create Statutory');
    }
  }

  async findByNomineeId(empId, id) {
    const nominee = await this.prisma.employee_nominee.findMany({
      where: {
        employee_id: Number(empId),
      },
    });

    return nominee;
  }

  async findByNomineeByEmployeeId(empId, id) {
    const nominee = await this.prisma.employee_nominee.findMany({
      where: {
        employee_id: Number(empId),
        nominee_id: Number(id)
      },
    });

    return nominee;
  }

  async findByFamilyByEmployeeId(empId, id) {
    const nominee = await this.prisma.employee_family.findMany({
      where: {
        employee_id: Number(empId),
        family_id: Number(id)
      },
    });

    return nominee;
  }

  async findByFamilyId(empId) {
    const family = await this.prisma.employee_family.findMany({
      where: {
        employee_id: Number(empId),
      },
    });

    return family;
  }

  async updateBenefit(benefitData, benefitId) {
    try {
      // console.log(this.prisma, "benefitData=", benefitData);

      // return
      const [benefit, empAllowance, empdeleteAllowance] = await prisma.$transaction(async (prisma) => {
        // Create the employee benefits record
        const benefit = await prisma.employee_benefits.update({
          where: {
            employee_benefit_id: Number(benefitId),
            employee_id: benefitData.emp_id
          },
          data: {
            // employee_id: benefitData.emp_id,
            employees: {
              connect: { employee_id: benefitData.emp_id },
            },
            salary_type: benefitData.salaryType,
            salary_known: benefitData.salaryKnown,
            basic_salary: benefitData.basicSalary,
            gross_salary: benefitData.grossSalary,
            ctc_salary: benefitData.ctcSalary,
            basic_percentage: benefitData.basicPercentage,
            wages_type: benefitData.wagesType,
            wages_rate: benefitData.wagesRate,
            wages_payment_mode: benefitData.wagesPaymentMode,
            wages_day: benefitData.wagesDay,
            payment_mode: benefitData.paymentMode,
            ot_rate: benefitData.otRate,
            labour_welfare_fund: benefitData.labourWelfareFund,
            // org_id: benefitData.org_id
            organizations: {
              connect: { org_id: benefitData.org_id },
            }
          },
        });

        const empdeleteAllowance = await prisma.employee_allowences.deleteMany({
          where: {
            employee_id: benefitData.emp_id
          },
        });
        // Create employee allowances
        const empAllowance = await prisma.employee_allowences.createMany({
          data: benefitData.employeeAllowance, // Pass an array of allowance objects
        });

        // Create employee weekly holidays
        // const empWeeklyOff = await prisma.employee_weekly_holidays.update({
        //   where: {
        //     employee_weekly_holiday_id: Number(benefitData.employeeWeeklyHoliday.employee_weekly_holiday_id),
        //     employee_id: benefitData.emp_id
        //   },
        //   data: benefitData.employeeWeeklyHoliday, // Pass an array of holiday objects
        // });

        return [benefit, empAllowance, empdeleteAllowance];
      });
      // return [benefit, empAllowance]
      return benefit
    } catch (error) {
      console.log(error, "eeeee");

      logger.error('Failed to create benefit data', { error: error.message, benefitData });
      throw new Error('Failed to create benefit data');
    }
  }


  async findByStatutoryId(empId) {
    const statutory = await this.prisma.employee_statutories.findFirst({
      where: {
        employee_id: Number(empId),
      },
      include: {
        kyc_additional_info: true,
      },
    });

    return statutory;
  }

  async createPayAndKyc(payData, kycData) {
    const tableName = 'employee_pay_and_kyc';
    const columns = Object.keys(payData);
    let values = []
    for (const property in payData) {
      values.push(property == 'kyc_additional_info' ? JSON.stringify(payData[property]) : payData[property])
    }
    const pay = await insert(columns, values, tableName);
    for (let index = 0; index < kycData?.kyc_additional_info?.length; index++) {
      const element = kycData?.kyc_additional_info[index];

      await pool.query(
        `
          INSERT INTO kyc_additional_info (employee_id, employee_statutory_id, employee_pay_and_kyc_id, document_type, document_number, attachment, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
        `,
        [
          payData.employee_id,
          null,
          pay.employee_pay_and_kyc_id,
          element.document_type,
          element.document_number,
          element.attachment,
          'Approved',
        ]
      );



      // await this.prisma.kyc_additional_info.create({
      //   employee_id:statutoryData.emp_id,
      //   employee_statutory_id:statutory.employee_statutory_id,
      //   employee_pay_and_kyc_id:null,
      //   document_type:element.document_type,
      //   document_number:element.document_number,
      //   attachment:element.attachment,
      //   status:'Approved'
      // })
    }
    return pay;

  }
  async updatePayAndKyc(payData, kycData, id) {
    const tableName = 'employee_pay_and_kyc';
    const conditionColumn = 'employee_pay_and_kyc_id';
    const columns = Object.keys(payData);
    let values = [];
    for (const property in payData) {
      values.push(property == 'kyc_additional_info' ? JSON.stringify(payData[property]) : payData[property])
    }
    const pay = await update(columns, values, tableName, conditionColumn, id);
    for (let index = 0; index < kycData?.kyc_additional_info?.length; index++) {
      const element = kycData?.kyc_additional_info[index];
      if (element?.kyc_id) {
        await pool.query(
          `
            UPDATE kyc_additional_info
            SET 
              employee_id = $1,
              employee_statutory_id = $2,
              employee_pay_and_kyc_id = $3,
              document_type = $4,
              document_number = $5,
              attachment = $6,
              status = $7
            WHERE kyc_id = $8
          `,
          [
            payData.employee_id,
            null,
            pay.employee_pay_and_kyc_id,
            element.document_type,
            element.document_number,
            element.attachment,
            'Approved',
            element.kyc_id
          ]
        );
      } else {
        await pool.query(
          `
            INSERT INTO kyc_additional_info (employee_id, employee_statutory_id, employee_pay_and_kyc_id, document_type, document_number, attachment, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
          `,
          [
            payData.employee_id,
            null,
            pay.employee_pay_and_kyc_id,
            element.document_type,
            element.document_number,
            element.attachment,
            'Approved',
          ]
        );
      }

    }
    return pay;

  }
  async getPayAndKyc(empId) {
    const employee_pay_and_kyc = await this.prisma.employee_pay_and_kyc.findFirst({
      where: {
        employee_id: Number(empId),
      },
      include: {
        kyc_additional_info: true,
      },
    });
    employee_pay_and_kyc.wages_days = employee_pay_and_kyc.wages_day;
    delete employee_pay_and_kyc.wages_day;

    return employee_pay_and_kyc;

  }

  async deleteFamily(empId, id) {
    const family = await this.prisma.employee_family.delete({
      where: {
        employee_id: Number(empId),
        family_id: Number(id)
      },
    });

    return family;
  }

  async deleteNominee(empId, id) {
    const nominee = await this.prisma.employee_nominee.delete({
      where: {
        employee_id: Number(empId),
        nominee_id: Number(id)
      },
    });

    return nominee;
  }


  async findAllEmployeeLeaveInformation(orgId, year, userId, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;

    let searchCondition = '';
    let searchParams = [year, orgId, userId, take, skip];

    if (queryParams.search) {
      const searchTerms = queryParams.search.split(" ").map(term => `%${term.trim()}%`);
      if (searchTerms.length === 2) {
        searchCondition = `AND (e.first_name ILIKE $6 AND e.last_name ILIKE $7)`;
        searchParams.push(searchTerms[0], searchTerms[1]);
      } else {
        searchCondition = `AND (e.first_name ILIKE $6 OR e.last_name ILIKE $6 OR e.employee_code ILIKE $6)`;
        searchParams.push(searchTerms[0]);
      }
    }

    const leaveInfo = await this.prisma.$queryRawUnsafe(`
      SELECT
        e.employee_id,
        e.first_name,
        e.last_name,
        e.employee_code,
        e.employee_image,
        d.dept_name,
        d2.designation_name,
        SUM(lb.leaves + COALESCE(lb.cf_leaves, 0))::numeric AS total_leaves,
        SUM(lb.used_leaves) AS used_leaves
      FROM employees e
      LEFT JOIN leave_balances lb ON e.employee_id = lb.employee_id AND lb.year = $1
      LEFT JOIN departments d ON e.department_id = d.dept_id
      LEFT JOIN designations d2 ON e.designation_id = d2.designation_id
      WHERE e.org_id = $2
        AND e.user_id <> $3
        ${searchCondition}
      GROUP BY e.employee_id, lb.employee_id, d.dept_id, d2.designation_id
      ORDER BY e.employee_id DESC
      LIMIT $4 OFFSET $5
    `, ...searchParams);


    const totalRecordsParams = [orgId];
    if (queryParams.search) totalRecordsParams.push(`%${queryParams.search}%`);

    const totalRecords = await this.prisma.$queryRawUnsafe(`
      SELECT COUNT(e.employee_id) AS total
      FROM employees e
      WHERE e.org_id = $1
      ${queryParams.search ? `AND (e.first_name ILIKE $2 OR e.last_name ILIKE $2 OR e.employee_code ILIKE $2)` : ''}
    `, ...totalRecordsParams);

    return {
      leaveInfo,
      pagination: {
        page,
        pageSize,
        total: Number(totalRecords[0]?.total || 0),
        totalPages: Math.ceil(Number(totalRecords[0]?.total || 0) / pageSize),
      }
    };
  }




  async findLeaveInfoByEmpById(empId, orgId, year) {
    return this.prisma.employees.findMany({
      where: {
        employee_id: empId,
        org_id: orgId
      },
      include: {
        leave_balances: {
          where: {
            year
          },
          include: {
            leave_types: true
          }
        },
        leave_request_details: {
          where: {
            start_date: {
              gte: new Date(`${new Date().getFullYear()}-01-01T00:00:00Z`)
            },
            end_date: {
              lte: new Date(`${new Date().getFullYear()}-12-31T23:59:59Z`)
            }
          }
        }
      }
    })
  }

  async findLeaveType(orgId, empType) {
    return await this.prisma.org_leave_policies.findMany({
      where: {
        org_id: orgId,
        for_emp: empType
      },
      include: {
        leave_types: {
          select: {
            leave_type_id: true,
            leave_type_name: true
          }
        }
      }
    });
  }

  async createApplyLeave(applyLeaveData) {
    try {
      return await this.prisma.leave_requests.create({
        data: applyLeaveData
      });
    } catch (error) {
      logger.error('Failed to apply leave', {
        error: error.message || error.error,
        applyLeaveData,
      });
      throw error;
    }
  }

  async createApplyLeaveDetail(applyLeaveData) {
    try {
      return await this.prisma.leave_request_details.createMany({
        data: applyLeaveData.apply_leave
      });
    } catch (error) {
      logger.error('Failed to apply leave', {
        error: error.message || error.error,
        applyLeaveData,
      });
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

  async findBalanceLeave(leaveTypeId, orgId, employeeId, empType) {
    return this.prisma.leave_balances.findMany({
      where: {
        leave_type_id: leaveTypeId,
        org_id: orgId,
        employee_id: employeeId,
        for_emp: empType,
        year: Number(new Date().getFullYear())
      },
      include: {
        leave_types: true
      }
    });
  }

  async updateBalanceLeave(data) {
    try {
      let leave_balances = [];
      data.map(async (leaveData) => {
        const result = await this.prisma.leave_balances.update({
          where: {
            balance_id: leaveData.params.balance_id,
            org_id: leaveData.params.org_id,
            employee_id: leaveData.params.employee_id
          },
          data: leaveData.updatedData
        });

        if (result) {
          leave_balances.push(result);
        }
      });

      return leave_balances;
    } catch (error) {
      logger.error('Failed to update Leave Balance', {
        error: error.message || error.error,
        leaveBalanceData,
      });
      throw error;
    }
  }

  async findAllEmployeeRequestedLeave(orgId, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;

    let searchCondition = {};
    if (queryParams.search) {
      const searchTerms = queryParams.search.split(" ").map(term => term.trim());
      if (searchTerms.length === 2) {
        const [firstNameTerm, lastNameTerm] = searchTerms;
        searchCondition = {
          employees: {
            AND: [
              { first_name: { contains: firstNameTerm, mode: "insensitive" } },
              { last_name: { contains: lastNameTerm, mode: "insensitive" } }
            ]
          }
        };
      } else {
        searchCondition = {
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
    }

    const leaveRequest = await this.prisma.leave_requests.findMany({
      include: {
        employees: {
          include: {
            departments: true,
            designations: true
          }
        }
      },
      where: {
        org_id: orgId,
        ...searchCondition
      },
      skip,
      take,
      orderBy: {
        request_id: 'desc',
      }
    });

    const totalRecords = await this.prisma.leave_requests.count({
      where: {
        org_id: orgId,
        ...searchCondition
      }
    });

    return {
      leaveRequest,
      pagination: {
        page,
        pageSize,
        total: totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      }
    }
  }



  async findEmployeeRequestedLeaveById(requestId, orgId) {
    return await this.prisma.leave_requests.findMany({
      where: {
        request_id: requestId,
        org_id: orgId
      },
      include: {
        leave_request_details: true
      }
    });
  }

  async updateRequestedLeave(requestId, orgId, leaveData) {
    try {
      return await this.prisma.leave_requests.update({
        where: {
          request_id: requestId,
          org_id: orgId
        },
        data: leaveData
      });
    } catch (error) {
      logger.error('Failed to update Requested Leave', {
        error: error.message || error.error,
        leaveData,
      });
      throw error;
    }
  }

  async findOrgLeavs(orgId, empType, leaveIds) {
    return await this.prisma.org_leave_policies.findMany({
      where: {
        org_id: orgId,
        OR: [
          { for_emp: empType },
          { for_emp: null },
        ],
        leave_type_id: {
          in: leaveIds
        }
      }
    });
  }
  async findAllEmployees(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {

    console.log(orgId, "opopop");

    const tableNames = 'employees';
    const offset = (page - 1) * pageLimit || 0; // Ensure offset is always an integer
    const searchQuery = search ? `%${search}%` : '%';
    const orderDirection = orderByDirection?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    const filterType = filter
    let statusFilter;

    if (filterType == "onboarding") {
      statusFilter = `e.status = 'onboarding'`
    } else if (filterType == 'permanent') {
      statusFilter = `e.employment_status = 'permanent'`
    } else if (filterType == 'probation') {
      statusFilter = `e.employment_status = 'provisionperiod'`
    } else if (filterType == 'resign') {
      statusFilter = `e.status = 'inactive'`
    } else if (filterType == 'inactive') {
      statusFilter = `e.status = 'inactive'`
    } else {
      statusFilter = `e.status = 'active'`
    }



    const aliasMap = {
      employee_id: 'e.employee_id',
      first_name: 'e.first_name',
      last_name: 'e.last_name',
      employee_code: 'e.employee_code',
      employee_image: 'e.employee_image',
      phone: 'e.phone',
      email: 'e.email',
      personal_email: 'e.personal_email',
      gender: 'e.gender',
      guardian_name: 'e.guardian_name',
      date_of_birth: 'e.date_of_birth',
      join_date: 'e.join_date',
      designation_name: 'de.designation_name',
      dept_name: 'dep.dept_name',
      permanent_address: 'e.permanent_address',
      present_address: 'e.present_address',
      exit_date: 'e.exit_date',
      status: 'e.status',
      gross_salary: 'b.gross_salary',
    };

    const orderColumn = aliasMap[orderByColumn] || 'e.employee_id';

    const query = `
    SELECT
      e.user_id,
      e.employee_id,
      e.first_name,
      e.last_name,
      e.employee_code,
      e.employee_image,
      e.phone,
      e.email,
      e.personal_email,
      e.shift_type,
      e.salary_type,
      e.branch_id,
      e.employment_type,
      e.employment_status,
      e.department_id,
      jsonb_build_object(
        'dept_name', dep.dept_name
      ) AS department,
      e.designation_id,
      jsonb_build_object(
        'designation_name', de.designation_name
      ) AS designation,
      e.join_date,
      e.date_of_birth,
      e.blood_group,
      e.gender,
      e.guardian_name,
      e.marital_status,
      jsonb_build_object(
        'state_name', (SELECT 
                                state_name
                            FROM 
                                indian_states
                            WHERE 
                                state_id=e.present_state
                      )
      ) AS state,
      e.present_state,
      e.present_city,
      e.present_address,
      e.permanent_address,
      c.bank_name,
      c.account_number,
      c.esic_insurance_number,
      c.uan_no,
      ef.exit_date,
      ef.settlement_date,
      jsonb_build_object(
        'gross_salary', be.gross_salary
      ) AS salary_info,
      jsonb_build_object(
        'salary_type', be.salary_type
      ) AS benefits,
        CASE 
        WHEN be.labour_welfare_fund IS NULL THEN 'no' 
        ELSE 'yes' 
      END AS labour_welfare_fund,
      e.status,
      CASE 
        WHEN ky.document_type IS NULL THEN 'no' 
        ELSE 'yes' 
      END AS kyc_details,
      CASE 
        WHEN c.esi_availability IS NULL THEN 'no' 
        ELSE 'yes' 
      END AS esi_availability,
      CASE 
        WHEN c.epf_availability IS NULL THEN 'no' 
        ELSE 'yes' 
      END AS epf_availability,
      CASE 
        WHEN c.bank_name IS NULL THEN 'no' 
        ELSE 'yes' 
      END AS bank
    FROM ${tableNames} AS e
    LEFT JOIN employee_statutories AS c
      ON c.employee_id = e.employee_id
    LEFT JOIN designations AS de
      ON de.designation_id = e.designation_id
    LEFT JOIN departments AS dep
      ON dep.dept_id = e.department_id
    LEFT JOIN employee_benefits AS be
      ON be.employee_id = e.employee_id
    LEFT JOIN kyc_additional_info AS ky
      ON ky.employee_id = e.employee_id
    LEFT JOIN exit_formalities AS ef
      ON ef.employee_id = e.employee_id
    WHERE e.org_id = $1 
      AND e.user_id <> ${orgId?.user_id}
      AND (
        e.first_name ILIKE $2 
        OR e.last_name ILIKE $2 
        OR e.gender::text ILIKE $2
        OR e.guardian_name ILIKE $2
        OR e.date_of_birth::text ILIKE $2
        OR e.join_date::text ILIKE $2
        OR e.phone ILIKE $2
        OR e.permanent_address ILIKE $2
        OR e.present_address ILIKE $2
        OR e.exit_date::text ILIKE $2
        OR be.gross_salary::text ILIKE $2
        OR c.uan_no ILIKE $2
        OR c.ppo_no ILIKE $2
        OR c.esic_insurance_number ILIKE $2
        OR c.bank_name ILIKE $2
        OR c.account_number ILIKE $2
        OR de.designation_name ILIKE $2
        OR dep.dept_name ILIKE $2
      ) 
      AND ${statusFilter}
    ORDER BY ${orderColumn} ${orderDirection}
    LIMIT $3 
    OFFSET $4::INTEGER
    `;

    console.log(query, "f=", `SELECT COUNT(*) FROM ${tableNames} WHERE org_id = $1   AND ${statusFilter}`);



    const countQuery = await pool.query(`SELECT COUNT(*) FROM ${tableNames} AS e WHERE e.org_id = $1   AND ${statusFilter}`, [orgId?.org_id]);
    const employees = await pool.query(query, [orgId?.org_id, searchQuery, pageLimit, offset]);

    return {
      employees: employees.rows,
      count: parseInt(countQuery.rows[0].count, 10),
    };
  }



  async getByUserId(id) {
    try {
      console.log(id);

      const employee = await this.db.findOne('employees', {
        where: { user_id: id },
      });
      console.log(employee, "eeeeee");

      return employee;
    } catch (error) {
      logger.error('Failed to find employee', { error: error.message, employeeId: empId });
      throw new Error('Failed to find employee');
    }
  }

  async createExitFormality(exitFormality) {
    try {
      const newExitFormality = await this.prisma.exit_formalities.create({
        data: {
          org_id: exitFormality.org_id,
          exit_date: exitFormality.exit_date,
          settlement_date: exitFormality.settlement_date,
          reason_for_exit: exitFormality.reason_for_exit,
          employee_id: exitFormality.employee_id, // Nullable, so ensure to handle it
        },
      });

      return newExitFormality;
    } catch (error) {
      console.error("Error creating exit formality:", error);

      throw new Error("Failed to create exit formalities");
    }
  }

  async updateExitFormality(exitFormality, id) {
    try {
      const updatedExitFormality = await this.prisma.exit_formalities.update({
        where: {
          exit_formality_id: id,
          employee_id: exitFormality.employee_id, // Including this assumes it must match both fields
        },
        data: {
          exit_date: exitFormality.exit_date,
          settlement_date: exitFormality.settlement_date,
          reason_for_exit: exitFormality.reason_for_exit,
          employee_id: exitFormality.employee_id, // Nullable, ensure it's valid
        },
      });

      return updatedExitFormality;
    } catch (error) {
      console.error("Error updating exit formalities:", error);

      throw new Error("Failed to update exit formalities");
    }
  }


  async getEmployeeInExitFormality(empId, id) {
    try {
      const employee = await this.db.findOne('exit_formalities', {
        where: {
          employee_id: empId,
          exit_formality_id: id
        },
      });
      return employee;
    } catch (error) {
      logger.error('Failed to find employee in exit formalities', { error: error.message, employeeId: empId });
      throw new Error('Failed to find employee');
    }
  }

  async getOrganizationBranchName(orgId, branch) {
    const { rows } = await pool.query(
      `
      SELECT branch_name, branch_id 
      FROM org_branches 
      WHERE org_id = $1 AND branch_name = ANY($2::text[])
      `,
      [orgId, branch]
    );
    return rows;
  }

  async getDesignationName(orgId, designation) {
    const { rows } = await pool.query(
      `
      SELECT designation_name, designation_id 
      FROM designations 
      WHERE org_id = $1 AND designation_name = ANY($2::text[])
      `,
      [orgId, designation]
    );
    console.log(rows, "rows===", orgId, designation);

    return rows;
  }
  async getDepartmentName(orgId, department) {
    const { rows } = await pool.query(
      `
      SELECT dept_name, dept_id 
      FROM departments 
      WHERE org_id = $1 AND dept_name = ANY($2::text[])
      `,
      [orgId, department]
    );
    console.log(rows, "rows", orgId, department);
    return rows;
  }

  async getStateName(state) {
    const { rows } = await pool.query(
      `
      SELECT state_name, state_id 
      FROM indian_states 
      WHERE state_name = ANY($1::text[])
      `,
      [state]
    );

    return rows;
  }

  async getExitFormalityById(orgId, empId) {
    try {
      const employee = await this.db.findOne('exit_formalities', {
        where: {
          employee_id: empId,
        },
      });

      return employee;
    } catch (error) {
      logger.error('Failed to find employee', { error: error.message, employeeId: empId });
      throw new Error('Failed to find employee');
    }
  }

  async checkDuplicate(data, org_id_field, org_id) {
    try {
        const fieldTableMapping = {
            phone: 'employees',
            email: ['users', 'employees'],
            esic_insurance_number: 'employee_statutories',
            uan_no: 'employee_statutories',
        };

        const duplicateResults = [];

        for (const [field, table] of Object.entries(fieldTableMapping)) {
            const value = data[field];
            if (!value) continue;

            const tables = Array.isArray(table) ? table : [table];
            for (const tableName of tables) {
                let query;
                let queryParams = [value];

                if (tableName === "users") {
                    query = `SELECT ${field}, '${tableName}' AS source_table FROM ${tableName} WHERE ${field} = $1`;
                } 
                else if (tableName === "employee_statutories") {
                    const empQuery = `SELECT employee_id FROM employees WHERE org_id = $1`;
                    const empResult = await pool.query(empQuery, [org_id]);
                    
                    if (empResult.rows.length > 0) {
                        const employeeIds = empResult.rows.map(row => row.employee_id);
                        
                        query = `SELECT ${field}, '${tableName}' AS source_table FROM ${tableName} WHERE ${field} = $1 AND employee_id = ANY($2::int[])`;
                        queryParams.push(employeeIds);
                    } else {
                        continue;
                    }
                } 
                else {
                    query = `SELECT ${field}, '${tableName}' AS source_table FROM ${tableName} WHERE ${field} = $1 AND ${org_id_field} = $2`;
                    queryParams.push(org_id);
                }

                const result = await pool.query(query, queryParams);
                if (result.rows.length > 0) {
                    duplicateResults.push({
                        duplicateField: field,
                        duplicateValue: value,
                        sourceTable: tableName,
                        duplicateData: result.rows[0],
                    });
                }
            }
        }

        return {
            isDuplicate: duplicateResults.length > 0,
            duplicateDetails: duplicateResults,
        };
    } catch (error) {
        console.error('Error in checkDuplicate:', error);
        throw new Error('Something Went Wrong!');
    }
}




  async findByEmployeeId(empId, orgId) {
    const nominee = await this.prisma.employees.findFirst({
      where: {
        employee_id: Number(empId),
        org_id: Number(orgId)
      },
    });

    return nominee;
  }

  async getEmployeeBenefit(empId, orgId) {
    const employee_benefit = await this.prisma.employee_benefits.findFirst({
      where: {
        employee_id: Number(empId),
        org_id: Number(orgId)
      },
    });

    return employee_benefit;
  }

  async getEmployeeBenefitsById(empId, orgId) {
    const employee_benefit = await this.prisma.employee_benefits.findFirst({
      where: {
        employee_id: Number(empId),
        org_id: Number(orgId)
      },
      include: {
        employees: {
          select: {
            // employee_weekly_holidays: true,
            employee_allowences: true
          }
        }

      },
    });

    return employee_benefit;
  }

  async getOrganisationPrefixAndCode(orgId) {
    const { rows } = await pool.query(
      `
      SELECT prefix, last_code_inserted 
      FROM org_benefit 
      WHERE org_id = $1
      `,
      [orgId]
    );
    return rows[0];
  }

  async getOrganisationPrefixAndCode(orgId) {
    const { rows } = await pool.query(
      `
      SELECT prefix, last_code_inserted 
      FROM org_benefit 
      WHERE org_id = $1
      `,
      [orgId]
    );
    return rows[0];
  }

  async updateOrganisationCode(code, orgId) {
    try {
      const { rows } = await pool.query(
        `
        UPDATE org_benefit
        SET last_code_inserted = $1
        WHERE org_id = $2
        RETURNING *;
        `,
        [code, orgId]
      );
      return rows[0];
    } catch (error) {
      logger.error('Failed to create employee', { error: error.message, employeeData });
      throw error;
    }

  }

  async findDuplicateWeeklyHoliday(orgId, weeklyOff, empId, weekId) {
    // return this.db.findAll('weekly_holidays', { where: { org_id: orgId } });
    let whereCond = {
      days: weeklyOff?.days,
      org_id: orgId,
      employee_id: empId
    }

    if (weekId) {
      whereCond.weekly_holiday_id = {
        not: weekId,
      };
    }
    const dublicateWeekOff = await this.prisma.weekly_holidays.findFirst({
      where: whereCond
    });

    console.log(dublicateWeekOff, "dublicateWeekOff==");
    return dublicateWeekOff

  }

  async findAlreadyAddedHoliday(orgId) {
    // return this.db.findAll('weekly_holidays', { where: { org_id: orgId } });
    let whereCond = {
      org_id: orgId,
      employee_id: null
    }

    const dublicateWeekOff = await this.prisma.
      org_benefit
      .findFirst({
        where: {
          org_id: orgId,
        },
        include: {
          organizations:
          {
            select: {
              weekly_holidays: {
                where: whereCond
              },
              // leave_type_name: true
            }
          }
        }
      });

    console.log(
      dublicateWeekOff, "dublicateWeekOff===",
      dublicateWeekOff.organizations.weekly_holidays
    );
    return dublicateWeekOff

  }

  async createEmployeeWeeklyHoliday(weekoffData) {
    try {
      return await this.db.create("weekly_holidays", weekoffData)
      // return await this.prisma.weekly_holidays.create({ data: weekoffData })
    } catch (error) {
      logger.error('Failed to create Employee weekly holiday', {
        error: error.message || error.error,
        weekoffData,
      });
      throw error;
    }
  }
  async updateEmployeeWeeklyHoliday(weekoffData, weekId) {
    try {
      console.log(weekoffData, "weekoffData1=");
      return await this.db.update("weekly_holidays", weekoffData, {
        where: {
          weekly_holiday_id: weekId,
          org_id: weekoffData?.org_id,
          employee_id: weekoffData?.employee_id,
        },
      })
      // return await this.prisma.weekly_holidays.create({ data: weekoffData })
    } catch (error) {
      logger.error('Failed to create Organization weekly holiday', {
        error: error.message || error.error,
        weekoffData,
      });
      throw error;
    }
  }

  async findEmployeeWeeklyHolidayById(orgId, weeklyId, empId, weekoff) {
    let whereCond = {
      org_id: orgId,
      weekly_holiday_id: weeklyId,
    }

    if (weekoff == "emp_label") {
      whereCond.employee_id = empId
    } else {
      whereCond.employee_id = null
    }
    console.log(whereCond, "whereCond=");
    // return
    return await this.prisma.weekly_holidays.findFirst({
      where: whereCond,
    });
  }

  async findEmployeeWeeklyHoliday(orgId, empId, weekoff) {

    let whereCond = {
      org_id: orgId
    }
    if (weekoff == "emp_label") {
      whereCond.employee_id = empId
    } else {
      whereCond.employee_id = null
    }

    const orgWeeklydata = await this.prisma.weekly_holidays.findMany({
      where: whereCond
    });
    return orgWeeklydata || [];
  }

  async deleteEmployeeWeeklyHolidayById(orgId, weeklyId, empId) {
    let whereCond = {
      org_id: orgId,
      weekly_holiday_id: weeklyId,
      employee_id: empId
    }
    console.log(whereCond, "whereCond=");

    return await this.prisma.weekly_holidays.deleteMany({
      where: whereCond,
    });
  }

  async findKyc(id) {
    console.log("log=", id);

    const { rows } = await pool.query(
      `
      SELECT * FROM kyc_additional_info
      WHERE kyc_id = $1;
      `,
      [id]
    );
    return rows
  }

  async deleteKyc(id) {
    const { rows } = await pool.query(
      `
      DELETE kyc_additional_info
      WHERE kyc_id = $1;
      `,
      [id]
    );
  }
}

module.exports = EmployeeRepository;
