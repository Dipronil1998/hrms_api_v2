const { EMPLOYEE_NOT_FOUND } = require('../../../shared/constants/error-messages.constant');
const { OK, CREATED, UNPROCESSABLE_ENTITY } = require('../../../shared/constants/status-codes.constant');
const { formatDate } = require('../../../shared/utils/date.util');
const { successResponse, errorResponse } = require('../../../shared/handler/response.handler');
const fs = require('fs').promises;

class EmployeeController {
  constructor({ employeeService }) {
    this.employeeService = employeeService;
  }

  async createEmployee(req, res, next) {
    try {
      let {
        is_same_permanent,
        ...employeeData
      } = req.body;

      is_same_permanent = is_same_permanent === 'true';

      if (is_same_permanent) {
        employeeData.present_address = employeeData.permanent_address;
        employeeData.present_city = employeeData.permanent_city;
        employeeData.present_state = employeeData.permanent_state;
        employeeData.present_country = employeeData.permanent_country;
        employeeData.present_pincode = employeeData.permanent_pincode;
        // employeeData.present_location = employeeData.permanent_location;
        employeeData.present_landmark = employeeData.permanent_landmark;
      }

      const employeeDataWithOrgAndUser = {
        ...employeeData,
        is_same_permanent,
      };

      const employee = await this.employeeService.createEmployee(employeeDataWithOrgAndUser, req.user, req?.file);

      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }

  async getEmployeeByID(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const empId = req?.params?.empId;
      const employee = await this.employeeService.getEmployee(orgId, empId);
      return successResponse(res, OK, employee);
    } catch (error) {
      next(error);
    }
  }

  async getAllEmployee(req, res, next) {
    try {
      const orgId = req?.user;
      const page = req?.query?.page || 1;
      const pageLimit = req?.query?.pageLimit || 10;
      const search = req?.query?.search || null;
      const status = req?.query?.status
      const orderByDirection = req?.query?.orderByDirection || 'DESC';
      const orderByColumn = req?.query?.orderByDirection;
      const filter = req?.query?.filter;

      const employee = await this.employeeService.getAllEmployee(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter);
      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }

  async updateEmployee(req, res, next) {
    try {
      const { id } = req?.params;
      const { org_id, user_id } = req.user;

      let {
        is_same_permanent,
        ...employeeData
      } = req.body;

      is_same_permanent = is_same_permanent === 'true';

      if (is_same_permanent) {
        employeeData.present_address = employeeData.permanent_address;
        employeeData.present_city = employeeData.permanent_city;
        employeeData.present_state = employeeData.permanent_state;
        employeeData.present_country = employeeData.permanent_country;
        employeeData.present_pincode = employeeData.permanent_pincode;
        // employeeData.present_location = employeeData.permanent_location;
        employeeData.present_landmark = employeeData.permanent_landmark;
      }

      const employeeDataWithOrgAndUser = {
        ...employeeData,
        is_same_permanent
      };
      console.log(employeeData, "employeeData");

      const employee = await this.employeeService.updateEmployee(employeeDataWithOrgAndUser, id, req.user, req?.file);

      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error, "error");

      next(error);
    }
  }

  async createNominee(req, res, next) {
    try {
      const { empId } = req?.params;
      const nominee = await this.employeeService.createNominee(req.body, req.file, req.user, empId);
      return successResponse(res, OK, nominee);
    } catch (error) {
      next(error);
    }
  }

  async updateNominee(req, res, next) {
    try {
      const { empId, id } = req?.params;
      const nominee = await this.employeeService.updateNominee(req.body, req.user, empId, id, req?.file);
      return successResponse(res, OK, nominee);
    } catch (error) {
      next(error);
    }
  }

  async createFamily(req, res, next) {
    try {
      const { empId } = req?.params;
      console.log(req.file, "req.file");

      const family = await this.employeeService.createFamily(req.body, req.file, req.user, empId);
      return successResponse(res, OK, family);
    } catch (error) {
      next(error);
    }
  }

  async updateFamily(req, res, next) {
    try {
      const { empId, id } = req?.params;
      const family = await this.employeeService.updateFamily(req.body, req.file, req.user, empId, id);
      return successResponse(res, OK, family);
    } catch (error) {
      next(error);
    }
  }

  async createStatutory(req, res, next) {
    try {
      const { empId } = req?.params;
      let dynamicPayload = {};
      Object.assign(dynamicPayload, req.body);
      if (req.files) {
        req.files.forEach((file) => {
          dynamicPayload[file.fieldname] = process.env.S3_BUCKET_URL + file.key;
        });
      }

      console.log(dynamicPayload);

      const kycAdditionalInfo = Array.isArray(dynamicPayload?.kyc_additional_info)
        ? dynamicPayload?.kyc_additional_info
        : Object.values(dynamicPayload?.kyc_additional_info || {});

      // console.log(kycAdditionalInfo, "kycAdditionalInfo")/;


      const newPayload = {
        esi_availability: dynamicPayload.esi_availability,
        esic_insurance_number: dynamicPayload.esic_insurance_number,
        esic_registration_date: dynamicPayload.esic_registration_date,
        epf_availability: dynamicPayload.epf_availability,
        member_payroll: dynamicPayload.member_payroll,
        epf_id_ac_no: dynamicPayload.epf_id_ac_no,
        uan_no: dynamicPayload.uan_no,
        ppo_no: dynamicPayload.ppo_no,
        employee_contribution: dynamicPayload.employee_contribution,
        retired_govt_employee: dynamicPayload.retired_govt_employee,
        epf_registration_date: dynamicPayload.epf_registration_date,
        epf_uan_attachment: dynamicPayload.epf_uan_attachment,
        bank_name: dynamicPayload.bank_name,
        branch_name: dynamicPayload.branch_name,
        account_number: dynamicPayload.account_number,
        ifsc_code: dynamicPayload.ifsc_code,
        esic_card_attachment: dynamicPayload.esic_card_attachment,
        kyc_additional_info: kycAdditionalInfo.map((info, index) => ({
          document_type: info.document_type,
          document_number: info.document_number,
          attachment: dynamicPayload[`kyc_additional_info[${index}][attachment]`],
          mandatory: info.mandatory,
        })),
      };


      const statutory = await this.employeeService.createStatutory(newPayload, empId);
      return successResponse(res, OK, statutory);
    } catch (error) {
      next(error);
    }
  }



  async updateStatutory(req, res, next) {
    try {
      const { empId, id } = req?.params;
      let dynamicPayload = {};
      Object.assign(dynamicPayload, req.body);
      if (req.files) {
        req.files.forEach((file) => {
          dynamicPayload[file.fieldname] = process.env.S3_BUCKET_URL + file.key;
        });
      }

      console.log(dynamicPayload, "dynamicPayload");

      const kycAdditionalInfo = Array.isArray(dynamicPayload?.kyc_additional_info)
        ? dynamicPayload?.kyc_additional_info
        : Object.values(dynamicPayload?.kyc_additional_info || {});


      const newPayload = {
        esi_availability: dynamicPayload.esi_availability == 'true' ? true : false,
        esic_insurance_number: dynamicPayload.esic_insurance_number,
        esic_registration_date: dynamicPayload.esic_registration_date,
        epf_availability: dynamicPayload.epf_availability == 'true' ? true : false,
        member_payroll: dynamicPayload.member_payroll == 'true' ? true : false,
        epf_id_ac_no: dynamicPayload.epf_id_ac_no,
        uan_no: dynamicPayload.uan_no,
        ppo_no: dynamicPayload.ppo_no,
        employee_contribution: dynamicPayload.employee_contribution,
        retired_govt_employee: dynamicPayload.retired_govt_employee == 'true' ? true : false,
        epf_registration_date: dynamicPayload.epf_registration_date,
        epf_uan_attachment: dynamicPayload.epf_uan_attachment,
        bank_name: dynamicPayload.bank_name,
        branch_name: dynamicPayload.branch_name,
        account_number: dynamicPayload.account_number,
        ifsc_code: dynamicPayload.ifsc_code,
        esic_card_attachment: dynamicPayload.esic_card_attachment,
        kyc_additional_info: kycAdditionalInfo.map((info, index) => ({
          document_type: info.document_type,
          document_number: info.document_number,
          attachment: dynamicPayload[`kyc_additional_info[${index}][attachment]`],
          mandatory: info.mandatory,
          kyc_id: info?.kyc_id
        })),
      };
      // console.log(newPayload, "newPpp");

      const family = await this.employeeService.updateStatutory(newPayload, empId, id);
      return successResponse(res, OK, family);
    } catch (error) {
      next(error);

    }
  }


  async createEmployeeBenefits(req, res, next) {
    try {
      const { empId } = req?.params;
      const { org_id, user_id } = req.user;

      const benefit = await this.employeeService.createBenefit(req.body, req.user, empId, org_id);
      return successResponse(res, OK, benefit);

    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  async updateEmployeeBenefits(req, res, next) {
    try {
      const { empId, id } = req?.params;
      const { org_id, user_id } = req.user;
      const benefit = await this.employeeService.updateBenefit(req.body, req.user, empId, id, org_id);
      return successResponse(res, OK, benefit);

    } catch (error) {
      console.log(error);

      next(error)
    }
  }

  async getNominee(req, res, next) {
    try {
      const { empId, nomineeId } = req?.params;
      const nominee = await this.employeeService.getNominee(empId, nomineeId);
      return successResponse(res, OK, nominee);
    } catch (error) {
      next(error)
    }
  }

  async getFamily(req, res, next) {
    try {
      const { empId, nomineeId } = req?.params;
      const nominee = await this.employeeService.getFamily(empId, nomineeId);
      return successResponse(res, OK, nominee);
    } catch (error) {
      next(error)
    }
  }
  async getStatutory(req, res, next) {
    try {
      const { empId } = req?.params;
      const nominee = await this.employeeService.getStatutory(empId);
      return successResponse(res, OK, nominee);
    } catch (error) {
      next(error)
    }
  }

  async createPayAndKyc(req, res, next) {
    try {
      const { empId } = req?.params;
      let dynamicPayload = {};
      Object.assign(dynamicPayload, req.body);
      if (req.files) {
        req.files.forEach((file) => {
          dynamicPayload[file.fieldname] = process.env.S3_BUCKET_URL + file.key;
        });
      }

      console.log(dynamicPayload, "dynamicPayload");

      const kycAdditionalInfo = Array.isArray(dynamicPayload?.kyc_additional_info)
        ? dynamicPayload?.kyc_additional_info
        : Object.values(dynamicPayload?.kyc_additional_info || {});


      const newPayload = {
        salary_type: dynamicPayload?.salary_type,
        payment_mode: dynamicPayload?.payment_mode,
        ammount: dynamicPayload?.ammount,
        payment_by: dynamicPayload?.payment_by,
        wages_type: dynamicPayload?.wages_type,
        wages_rate: dynamicPayload?.wages_rate,
        wages_payment_mode: dynamicPayload?.wages_payment_mode,
        wages_days: dynamicPayload?.wages_days,
        bank_name: dynamicPayload?.bank_name,
        branch_name: dynamicPayload?.branch_name,
        account_number: dynamicPayload?.account_number,
        ifsc_code: dynamicPayload?.ifsc_code,
        kyc_additional_info: kycAdditionalInfo.map((info, index) => ({
          document_type: info.document_type,
          document_number: info.document_number,
          attachment: dynamicPayload[`kyc_additional_info[${index}][attachment]`],
          mandatory: info.mandatory,
        })),
      };
      const payKyc = await this.employeeService.createPayKyc(newPayload, empId);
      return successResponse(res, CREATED, payKyc);

    } catch (error) {
      next(error);
      console.log(error);
    }
  }
  async updatePayAndKyc(req, res, next) {
    try {
      const { empId, id } = req?.params;
      let dynamicPayload = {};
      Object.assign(dynamicPayload, req.body);
      if (req.files) {
        req.files.forEach((file) => {
          dynamicPayload[file.fieldname] = process.env.S3_BUCKET_URL + file.key;
        });
      }

      console.log(dynamicPayload, "dynamicPayload");

      const kycAdditionalInfo = Array.isArray(dynamicPayload?.kyc_additional_info)
        ? dynamicPayload?.kyc_additional_info
        : Object.values(dynamicPayload?.kyc_additional_info || {});


      const newPayload = {
        salary_type: dynamicPayload?.salary_type,
        payment_mode: dynamicPayload?.payment_mode,
        ammount: dynamicPayload?.ammount,
        payment_by: dynamicPayload?.payment_by,
        wages_type: dynamicPayload?.wages_type,
        wages_rate: dynamicPayload?.wages_rate,
        wages_payment_mode: dynamicPayload?.wages_payment_mode,
        wages_days: dynamicPayload?.wages_days,
        bank_name: dynamicPayload?.bank_name,
        branch_name: dynamicPayload?.branch_name,
        account_number: dynamicPayload?.account_number,
        ifsc_code: dynamicPayload?.ifsc_code,
        kyc_additional_info: kycAdditionalInfo.map((info, index) => ({
          document_type: info.document_type,
          document_number: info.document_number,
          attachment: dynamicPayload[`kyc_additional_info[${index}][attachment]`],
          mandatory: info.mandatory,
          kyc_id: info?.kyc_id
        })),
      };

      console.log(newPayload, "newPayload");

      const payKyc = await this.employeeService.updatePayAndKyc(newPayload, empId, id);
      return successResponse(res, OK, payKyc);

    } catch (error) {
      next(error);
      console.log(error);
    }
  }
  async getPayAndKyc(req, res, next) {
    try {
      const { empId } = req?.params;
      const payKyc = await this.employeeService.getPayAndKyc(empId);
      return successResponse(res, OK, payKyc);

    } catch (error) {
      next(error);
      console.log(error);
    }
  }
  async deleteNominee(req, res, next) {
    try {
      const { org_id } = req?.user
      const { empId, id } = req?.params;
      await this.employeeService.deleteNominee(empId, id, org_id);
      return successResponse(res, OK, "nominee delete successfully");
    } catch (error) {
      next(error)
    }
  }

  async deleteFamily(req, res, next) {
    try {
      const { empId, id } = req?.params;
      await this.employeeService.deleteFamily(empId, id);
      return successResponse(res, OK, "family delete successfully.");
    } catch (error) {
      next(error)
    }
  }

  async getLeaveInformation(req, res, next) {
    try {
      const leaveInfo = await this.employeeService.getLeaveInformation(req?.user, req?.query);
      return successResponse(res, OK, leaveInfo);
    } catch (error) {
      next(error);
    }
  }

  async getLeaveInformationByEmpId(req, res, next) {
    try {
      const leaveInfo = await this.employeeService.getLeaveInformationByEmpId(req?.params?.empId, req?.user);
      return successResponse(res, OK, leaveInfo);
    } catch (error) {
      next(error);
    }
  }

  async applyLeave(req, res, next) {
    try {
      const applyLeave = await this.employeeService.applyLeave(req?.params?.empId, req?.body, req?.user);
      return successResponse(res, CREATED, applyLeave);
    } catch (error) {
      next(error);
    }
  }

  async getRequestedLeave(req, res, next) {
    try {
      const requestedLeave = await this.employeeService.getRequestedLeave(req?.user, req.query);
      return successResponse(res, OK, requestedLeave);
    } catch (error) {
      next(error);
    }
  }

  async getRequestedLeaveById(req, res, next) {
    try {
      const requestedLeave = await this.employeeService.getRequestedLeaveById(req?.params?.requestId, req?.user);
      return successResponse(res, OK, requestedLeave);
    } catch (error) {
      next(error);
    }
  }

  async approvedRequestedLeaveById(req, res, next) {
    try {
      const requestedLeave = await this.employeeService.approvedRequestedLeaveById(req?.params?.requestId, req?.body, req?.user);
      return successResponse(res, OK, requestedLeave);
    } catch (error) {
      next(error);
    }
  }

  async createEmployeeExitFormality(req, res, next) {
    try {
      const exitFormality = await this.employeeService.createEmployeeExitFormality(req?.params?.empId, req?.body, req?.user);
      return successResponse(res, CREATED, exitFormality);
    } catch (error) {
      next(error);
    }
  }

  async updateEmployeeExitFormality(req, res, next) {
    try {
      const exitFormality = await this.employeeService.updateEmployeeExitFormality(req?.params?.empId, req?.body, req?.user, req?.params?.id);
      return successResponse(res, OK, exitFormality);
    } catch (error) {
      next(error);
    }
  }

  async importXl(req, res, next) {
    try {
      const file = req.file;
      const orgId = req?.user?.org_id;
      const importXlCheck = await this.employeeService.importXl(file, orgId);
      console.log(req.file.path, "path =");

      await fs.unlink(req.file.path);
      if (importXlCheck.status) {
        return successResponse(res, OK, importXlCheck)
      }
      return successResponse(res, UNPROCESSABLE_ENTITY, importXlCheck);

    } catch (error) {
      console.log("uuuuuu", error);
    }
  }
  async importCreate(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const importCreateCheck = await this.employeeService.importCreate(req?.body, orgId);
      return successResponse(res, OK, importCreateCheck ? "Employee imported Successfully" : "Something went wrong");

    } catch (error) {

      console.log("uuuuuu", error);
      next(error);
    }
  }

  async getExitFormalityByEmpId(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const empId = req?.params?.empId;
      const employee = await this.employeeService.getEmployeeExitFormality(orgId, empId);
      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }
  async getEmployeeBenefits(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const empId = req?.params?.empId;
      const employee = await this.employeeService.getEmployeeBenefits(orgId, empId);
      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }

  async getEmployeeBenefits(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const empId = req?.params?.empId;
      const employee = await this.employeeService.getEmployeeBenefits(orgId, empId);
      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }

  async getEmployeeBenefitsAllowance(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const empId = req?.params?.empId;
      const employee = await this.employeeService.getEmployeeBenefitsAllowance(orgId, empId);
      return successResponse(res, OK, employee);
    } catch (error) {
      console.log(error);

      next(error);
    }
  }

  async createEmployeeWeeklyHolidays(req, res, next) {
    try {
      const orgWeeklyHoliday = await this.employeeService.createEmployeeWeeklyHolidays(
        req.body,
        req.user,
        req.params.empId
      );
      return successResponse(res, CREATED, orgWeeklyHoliday);
    } catch (error) {
      console.log(error);

      next(error)
    }
  }

  async updateEmployeeWeeklyHolidays(req, res, next) {
    try {
      const { empId, weekId } = req?.params;
      const empWeeklyHoliday = await this.employeeService.updateEmployeeWeeklyHolidays(
        req.body,
        req.user,
        weekId,
        empId
      );
      return successResponse(res, OK, empWeeklyHoliday);
    } catch (error) {
      console.log(error);

      next(error)
    }
  }

  async getEmployeeWeeklyHolidayById(req, res, next) {
    try {
      const { empId, weekId } = req?.params;
      const weekoffData = await this.employeeService.getEmployeeWeeklyHolidayById(empId, weekId, req.user, req?.query?.weekoff);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async getEmployeeWeeklyHoliday(req, res, next) {
    try {
      const { empId } = req?.params;
      const weekoffData = await this.employeeService.getEmployeeWeeklyHoliday(req.user, empId, req?.query?.weekoff);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async deleteEmployeeWeeklyHolidayById(req, res, next) {
    try {
      const { empId, weekId } = req?.params;
      const weekoffData = await this.employeeService.deleteEmployeeWeeklyHolidayById(empId, weekId, req.user);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async deleteKyc(req, res, next) {
    try {
      const { id } = req?.params;

      const weekoffData = await this.employeeService.deleteKyc(id);
      return successResponse(res, OK, weekoffData);
    } catch (error) {
      next(error);
    }
  }

  async salaryImportCSV(req, res, next) {
    try {
      const file = req.file;
      const orgId = req?.user?.org_id;
      const importCSVCheck = await this.employeeService.imporSalaryCSV(file, orgId);
      // console.log(req.file.path, "path =");
      return successResponse(res, OK, importCSVCheck)
      // await fs.unlink(req.file.path);
      // if (importCSVCheckimportXlCheck.status) {
      //   return successResponse(res, OK, importXlCheck)
      // }
      // return successResponse(res, UNPROCESSABLE_ENTITY, importXlCheck);

    } catch (error) {
      next(error)
    }
  }

}

module.exports = EmployeeController;
