const XLSX = require("xlsx");
const employeeImportSchema = require("../../schemas/employee-import.schema");
const moment = require("moment");
const fs = require('fs');
const csvParser = require('csv-parser');

class ImportXlStrategies {
    constructor(employeeRepository, organizationRepository) {
        this.employeeRepository = employeeRepository;
        this.organizationRepository = organizationRepository;
    }

    async execute(file, orgId) {
        const filePath = file.path;
        const results = [];
        const errorLogs = [];

        return new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csvParser())
                .on('data', (row) => {
                    const rowNumber = results.length + 1;

                    if (!row.first_name ) {
                        errorLogs.push(
                            {
                                rowNumber,
                                errors: [`First name is required.`]
                            }
                        );
                    }
                    if (!row.last_name) {
                        errorLogs.push(
                            {
                                rowNumber,
                                errors: [`Last name is required.`]
                            }
                        );
                    }
                    if (row?.date_of_birth && !this.isValidDateFormat(row.date_of_birth.trim())) {
                        errorLogs.push(
                            {
                                rowNumber,
                                errors: [`Invalid Date Format: ${row.date_of_birth} (Expected YYYY-MM-DD)`]
                            }
                        );
                    }
                    if (row?.join_date && !this.isValidDateFormat(row.join_date.trim())) {
                        errorLogs.push(
                            {
                                rowNumber,
                                errors: [`Invalid Date Format: ${row.join_date} (Expected YYYY-MM-DD)`]
                            }
                        );
                    }
                    if (row?.esic_registration_date && row.epf_availability?.toLowerCase() === 'yes' && !this.isValidDateFormat(row.esic_registration_date.trim())) {
                        errorLogs.push(
                            {
                                rowNumber,
                                errors: [`Invalid Date Format: ${row.esic_registration_date} (Expected YYYY-MM-DD)`]
                            }
                        );
                    }

                    row.rowNumber = rowNumber;
                    results.push(row);
                })
                .on('end', async () => {
                    console.log("Processing Employee Data...");

                    // Fetch organization-related data
                    const uniqueBranches = [...new Set(results.map(row => row.branch || "Main"))];
                    const uniqueDesignations = [...new Set(results.map(row => row.designation?.trim() || ""))];
                    const uniqueDepartments = [...new Set(results.map(row => row.department || ""))];
                    const uniqueStates = [...new Set(results.map(row => row.permanent_state || ""))];

                    const [branches, designations, departments, states] = await Promise.all([
                        this.employeeRepository.getOrganizationBranchName(orgId, uniqueBranches),
                        this.employeeRepository.getDesignationName(orgId, uniqueDesignations),
                        this.employeeRepository.getDepartmentName(orgId, uniqueDepartments),
                        this.employeeRepository.getStateName(uniqueStates),
                    ]);

                    const branchMap = new Map(branches?.map(b => [b.branch_name, b.branch_id]));
                    const designationMap = new Map(designations?.map(d => [d.designation_name, d.designation_id]));
                    const departmentMap = new Map(departments?.map(dep => [dep.dept_name, dep.dept_id]));
                    const stateMap = new Map(states?.map(s => [s.state_name, s.state_id]));

                    const phoneMap = new Map();
                    const emailMap = new Map();
                    const esicInsuranceNumberMap = new Map();
                    const uanNoMap = new Map();
                    const employeeCode = new Map();

                    for (const row of results) {
                        const { rowNumber, ...data } = row;

                        row.branch_id = branchMap.get(data.branch || "Main") || null;
                        row.designation_id = designationMap.get(data.designation) || null;
                        row.department_id = departmentMap.get(data.department) || null;
                        row.state_id = stateMap.get(data.permanent_state) || null;

                        if (!row.branch_id) errorLogs.push({ rowNumber, errors: [`Branch not found: ${data.branch}`] });
                        if (data.designation) {
                            if (!row.designation_id) errorLogs.push({ rowNumber, errors: [`Designation not found: ${data.designation}`] });
                        }
                        if (data.designation) {
                            if (!row.department_id) errorLogs.push({ rowNumber, errors: [`Department not found: ${data.department}`] });
                        }

                        if (data.employee_code != "") {
                            if (employeeCode.has(data.employee_code)) errorLogs.push({ rowNumber, errors: [`Duplicate employee code found: ${data.employee_code}`] });
                            else employeeCode.set(data.employee_code, rowNumber);
                        }

                        if (phoneMap.has(data.phone)) errorLogs.push({ rowNumber, errors: [`Duplicate phone found: ${data.phone}`] });
                        else phoneMap.set(data.phone, rowNumber);

                        if (row.esi_availability?.toLowerCase() === 'yes' && esicInsuranceNumberMap.has(data.esic_insurance_number)) {
                            errorLogs.push({ rowNumber, errors: [`Duplicate ESI number found: ${data.esic_insurance_number}`] });
                        } else {
                            esicInsuranceNumberMap.set(data.esic_insurance_number, rowNumber);
                        }

                        if (row.epf_availability?.toLowerCase() === 'yes' && uanNoMap.has(data.uan_no)) {
                            errorLogs.push({ rowNumber, errors: [`Duplicate UAN number found: ${data.uan_no}`] });
                        } else {
                            uanNoMap.set(data.uan_no, rowNumber);
                        }
                        const checkDuplicate = await this.employeeRepository.checkDuplicate({
                            ...data,
                            org_id: orgId,
                            branch_id: row.branch_id,
                            designation_id: row.designation_id,
                            department_id: row.department_id,
                            state_id: row.state_id
                        }, 'org_id', orgId);

                        if (checkDuplicate.isDuplicate) {
                            checkDuplicate.duplicateDetails.forEach((detail) => {
                                errorLogs.push({
                                    rowNumber,
                                    errors: [`Duplicate field: ${detail.duplicateField} = ${detail.duplicateValue}`],
                                });
                            });
                        }

                        const { error } = employeeImportSchema.validate({
                            ...data,
                            branch_id: row.branch_id,
                            designation_id: row.designation_id,
                            department_id: row.department_id,
                            state_id: row.state_id
                        }, { abortEarly: false });
                        if (error) {
                            errorLogs.push({ rowNumber, errors: error.details.map(err => err.message.replace(/"/g, '')) });
                        }
                    }

                    return resolve(errorLogs.length > 0
                        ? { status: false, errorLogs }
                        : { status: true, message: "All rows are valid!", data: results });
                })
                .on('error', (error) => reject(error));
        });
    }

    isValidDateFormat(dateStr) {
        return /^\d{4}-\d{2}-\d{2}$/.test(dateStr); // YYYY-MM-DD format
    }
    async executeTest(file, orgId) {
        const filePath = file.path;
        const wb = XLSX.readFile(filePath);
        const sheets = wb.SheetNames;

        if (!sheets.length) return { status: false, message: "No sheets found." };

        const worksheet = wb.Sheets[sheets[0]];
        const results = XLSX.utils.sheet_to_json(worksheet, {
            defval: '',
            raw: false,
            cellText: false,
            cellDates: true,
        }).map((row, index) => ({
            ...row,
            date_of_birth: this.formatDate(row.date_of_birth),
            join_date: this.formatDate(row.join_date),
            esic_registration_date: this.formatDate(row.esic_registration_date),
            rowNumber: index + 1
        }));

        // Batch fetch data
        const uniqueBranches = [...new Set(results.map(row => row.branch || "Main"))];
        const uniqueDesignations = [...new Set(results.map(row => row.designation.trim()))];
        const uniqueDepartments = [...new Set(results.map(row => row.department))];
        const uniqueStates = [...new Set(results.map(row => row.permanent_state))];

        console.log(uniqueStates, "uniqueStates=");

        const [branches, designations, departments, states] = await Promise.all([
            this.employeeRepository.getOrganizationBranchName(orgId, uniqueBranches),
            this.employeeRepository.getDesignationName(orgId, uniqueDesignations),
            this.employeeRepository.getDepartmentName(orgId, uniqueDepartments),
            this.employeeRepository.getStateName(uniqueStates),
        ]);

        const branchMap = new Map(branches?.map(b => [b.branch_name, b.branch_id]));
        const designationMap = new Map(designations?.map(d => [d.designation_name, d.designation_id]));
        const departmentMap = new Map(departments?.map(dep => [dep.dept_name, dep.dept_id]));
        const stateMap = new Map(states?.map(s => [s.state_name, s.state_id]));

        console.log(stateMap, "stateMap=");

        const errorLogs = [];
        const CHUNK_SIZE = 1000;

        const phoneMap = new Map();
        const emailMap = new Map();
        const esicInsuranceNumberMap = new Map();
        const uanNoMap = new Map();

        for (let i = 0; i < results.length; i += CHUNK_SIZE) {
            const chunk = results.slice(i, i + CHUNK_SIZE);

            await Promise.all(chunk.map(async (row) => {
                const { rowNumber, ...data } = row;

                const branch_id = branchMap.get(data.branch || "Main");
                const designation_id = designationMap.get(data.designation);
                const department_id = departmentMap.get(data.department);
                const state_id = stateMap.get(data.permanent_state);

                row.branch_id = branch_id || null;
                row.designation_id = designation_id || null;
                row.department_id = department_id || null;
                row.state_id = state_id || null;
                row.esi_availability = data.esi_availability.toLowerCase() === 'yes';
                row.epf_availability = data.epf_availability.toLowerCase() === 'yes';
                row.retired_govt_employee = data.retired_govt_employee.toLowerCase() === 'yes';

                console.log(row, "Processed Row Data");

                if (!branch_id) errorLogs.push({ rowNumber, errors: [`Branch not found: ${data.branch}`] });
                if (data.designation && data.department) {
                    if (!designation_id) errorLogs.push({ rowNumber, errors: [`Designation not found: ${data.designation}`] });
                    if (!department_id) errorLogs.push({ rowNumber, errors: [`Department not found: ${data.department}`] });
                }

                if (phoneMap.has(data.phone)) {
                    errorLogs.push({ rowNumber, errors: [`Duplicate phone found: ${data.phone}`] });
                } else {
                    phoneMap.set(data.phone, rowNumber);
                }

                if (row?.esi_availability && esicInsuranceNumberMap.has(data.esic_insurance_number)) {
                    errorLogs.push({ rowNumber, errors: [`Duplicate ESI number found: ${data.esic_insurance_number}`] });
                } else {
                    esicInsuranceNumberMap.set(data.esic_insurance_number, rowNumber);
                }

                if (row?.epf_availability && uanNoMap.has(data.uan_no)) {
                    errorLogs.push({ rowNumber, errors: [`Duplicate UAN number found: ${data.uan_no}`] });
                } else {
                    uanNoMap.set(data.uan_no, rowNumber);
                }

                const checkDuplicate = await this.employeeRepository.checkDuplicate({
                    ...data,
                    org_id: orgId,
                    branch_id,
                    designation_id,
                    department_id,
                    state_id
                }, 'org_id', orgId);

                if (checkDuplicate.isDuplicate) {
                    checkDuplicate.duplicateDetails.forEach((detail) => {
                        errorLogs.push({
                            rowNumber,
                            errors: [`Duplicate field: ${detail.duplicateField} = ${detail.duplicateValue}`],
                        });
                    });
                }

                const { error } = employeeImportSchema.validate({ ...data, branch_id, designation_id, department_id, state_id }, { abortEarly: false });
                if (error) {
                    errorLogs.push({ rowNumber, errors: error.details.map(err => err.message.replace(/"/g, '')) });
                }
            }));
        }

        const mergedErrors = errorLogs.reduce((acc, log) => {
            if (!acc.has(log.rowNumber)) {
                acc.set(log.rowNumber, { rowNumber: log.rowNumber, errors: [] });
            }
            acc.get(log.rowNumber).errors.push(...log.errors);
            return acc;
        }, new Map());

        const finalErrorLogs = Array.from(mergedErrors.values());

        return finalErrorLogs.length > 0
            ? { status: false, errorLogs: finalErrorLogs }
            : { status: true, message: "All rows are valid!", data: results };
    }

    convertExcelDate(excelDate) {
        if (!isNaN(excelDate) && excelDate > 10000) {
            // Convert Excel Serial Number to YYYY-MM-DD
            return moment(new Date((excelDate - 25569) * 86400000)).format('YYYY-MM-DD');
        }
        return excelDate; // Return as-is if it's not a number
    }
    formatDate(value) {
        if (!value) return '';

        return moment(value, ["YYYY-MM-DD", "MM/DD/YYYY"]).format("YYYY-MM-DD");
    }
}

module.exports = ImportXlStrategies;
