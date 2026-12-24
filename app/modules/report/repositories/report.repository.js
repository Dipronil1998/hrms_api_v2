const { pool } = require("../../../helper/queryHelper");

class ReportRepository {
    constructor({ databasePg, prisma }) {
        this.db = databasePg.getDbContext();
        this.prisma = prisma;
    }

    async salary(org, month, year, salary_type, page, limit, search, order_type, dept_id) {
        let pageLimit = page || null
        let Limit = limit || null
        const [salaryRes, totalEmployee, newJoineeEmployeeCount, orgDetails, leftEmployees, getEmployeeByGender] = await Promise.all([
            this.getAllSalary(org, month, year, salary_type, pageLimit, Limit, search, order_type,dept_id),
            this.getTotalEmployee(org),
            this.newJoineeEmployee(org, month, year),
            this.getOrgDetails(org),
            this.getTotalLeftEmployee(org, month, year),
            this.getEmployeeByGender(org)
        ]);

        let statistics = {
            totalNewEmployees: newJoineeEmployeeCount?.rows.length > 0 ? newJoineeEmployeeCount?.rows[0].new_joinees : 0,
            totalSalariedEmployees: 0,
            totalWagesEmployees: 0,
            totalEpfMembers: 0,
            totalEsiMembers: 0,
            totalPtaxUnderEmployees: 0,
            totalGrossWages: 0,
            totalEpfCoverGrossWages: 0,
            totalEpfNotCoverGrossWages: 0,
            totalEsiCoveredWages: 0,
            totalNotEsiCoveredWages: 0,
            totalEpfContribution: 0,
            totalEsiContribution: 0,
            totalPtaxAmount: 0,
            totalAdvanceAmount: 0,
            totalNetAmountPayable: 0,
            totalOnLeaveEmployees: 0,
            totalMaleEmployees: 0,
            totalFemaleEmployees: 0,
            totalOtherEmployees: 0
        };

        salaryRes.salary?.rows.forEach(data => {
            statistics.totalGrossWages += data?.gross_salary || 0;
            statistics.totalAdvanceAmount += data?.advance_amount || 0;
            statistics.totalNetAmountPayable += data?.payable_salary || 0;

            if (data.epf_amount != 0) {
                statistics.totalEpfContribution += data?.epf_amount || 0;
                statistics.totalEpfCoverGrossWages += data?.epf_wages || 0;
                statistics.totalEpfMembers++;
            } else {
                statistics.totalEpfNotCoverGrossWages += data?.gross_salary || 0;
            }

            if (data.esi_amount != 0) {
                statistics.totalEsiContribution += data?.esi_amount || 0;
                statistics.totalEsiCoveredWages += data?.esi_wages || 0;
                statistics.totalEsiMembers++;
            } else {
                statistics.totalNotEsiCoveredWages += data?.gross_salary || 0;
            }

            if (data.pTaxAmount != 0) {
                statistics.totalPtaxAmount += data?.pTaxAmount || 0;
                statistics.totalPtaxUnderEmployees++;
            }

            if (data?.payable_days <= 0) {
                statistics.totalOnLeaveEmployees++;
            }
        });

        totalEmployee?.rows.forEach(employee => {
            if (employee.salary_type === "salary") {
                statistics.totalSalariedEmployees += parseInt(employee.active_count, 10);
            } else if (employee.salary_type === "wages") {
                statistics.totalWagesEmployees += parseInt(employee.active_count, 10);
            }

            console.log(totalEmployee?.rows);

        });

        getEmployeeByGender?.rows.forEach(employee => {
            const count = parseInt(employee.active_count, 10) || 0;
            if (employee?.gender === "male") {
                statistics.totalMaleEmployees += count;
            } else if (employee?.gender === "female") {
                statistics.totalFemaleEmployees += count;
            } else {
                statistics.totalOtherEmployees += count;
            }
        });

        return {
            salary: salaryRes?.salary?.rows,
            count: salaryRes?.count,
            pagesNumber: Math.round(salaryRes?.count / limit),
            org_details: orgDetails?.rows[0],
            additional_details: {
                total_employee: statistics.totalSalariedEmployees + statistics.totalWagesEmployees,
                total_salaried_employees: statistics.totalSalariedEmployees,
                total_new_employees: Number(statistics?.totalNewEmployees) || 0,
                total_wages_employees: statistics.totalWagesEmployees,
                total_left_employees: Number(leftEmployees?.rows[0]?.inactive_count) || 0,
                total_on_leave_employee: statistics.totalOnLeaveEmployees,
                total_epf_member: statistics.totalEpfMembers,
                total_esi_member: statistics.totalEsiMembers,
                total_ptax_under_employee: statistics.totalPtaxUnderEmployees,
                total_male_emp: statistics.totalMaleEmployees,
                total_female_emp: statistics.totalFemaleEmployees,
                total_others_emp: statistics.totalOtherEmployees,
                total_gross_wages: statistics.totalGrossWages,
                total_epf_cover_gross_wages: statistics.totalEpfCoverGrossWages,
                total_epf_not_cover_gross_wages: statistics.totalEpfNotCoverGrossWages,
                total_esi_covered_wages: statistics.totalEsiCoveredWages,
                total_not_esi_covered_wages: statistics.totalNotEsiCoveredWages,
                total_epf_contribution: statistics.totalEpfContribution,
                total_esi_contribution: statistics.totalEsiContribution,
                total_ptax_amount: statistics.totalPtaxAmount,
                total_advance_amount: statistics.totalAdvanceAmount,
                total_net_amount_payable_after_deduction: statistics.totalNetAmountPayable
            },
            headers: await this.salaryReportHeaders()
        };
    }

    async payslip(empId, org, month, year) {
        const payslip = await this.getSalaryByEmployee(empId, org, month, year);
        const array = await this.monthCal(Number(month));
        let YTD = {};
        let allowancesYTD = {};

        console.log(array, "array", array.length, "month", month);

        for (let i = 0; i < array.length; i++) {
            let months = array[i];
            let currentYear = Number(year);
            let years = (month <= 3) ? (months <= 3) ? currentYear : currentYear - 1 : currentYear;

            const ytdValue = await this.getYTDByEmployee(empId, org, months, years);
            // console.log(ytdValue.rows, "ytdValue=", months, "year", years, ytdValue?.rows?.[0]?.allowance);

            if (ytdValue?.rows?.length > 0) {
                let ytdRow = ytdValue.rows[0];

                YTD.payable_basic_salary_YTD = (YTD[`payable_basic_salary_YTD`] || 0) + ytdValue?.rows?.[0]?.payable_basic_salary;
                YTD.epf_amount_YTD = (YTD[`epf_amount_YTD`] || 0) + ytdValue?.rows?.[0]?.epf_amount;
                YTD.esi_amount_YTD = (YTD[`esi_amount_YTD`] || 0) + ytdValue?.rows?.[0]?.esi_amount;
                YTD.ot_amount_YTD = (YTD[`ot_amount_YTD`] || 0) + ytdValue?.rows?.[0]?.ot_amount;
                YTD.pTaxAmount_YTD = (YTD[`pTaxAmount_YTD`] || 0) + ytdValue?.rows?.[0]?.pTaxAmount;
                YTD.bonus_amount_YTD = (YTD[`bonus_amount_YTD`] || 0) + ytdValue?.rows?.[0]?.bonus_amount;
                YTD.incentive_amount_YTD = (YTD[`incentive_amount_YTD`] || 0) + ytdValue?.rows?.[0]?.incentive_amount;
                YTD.any_other_amt_YTD = (YTD[`any_other_amt_YTD`] || 0) + ytdValue?.rows?.[0]?.any_other_amt;
                YTD.canteen_YTD = (YTD[`canteen_YTD`] || 0) + ytdValue?.rows?.[0]?.canteen;
                YTD.tds_YTD = (YTD[`tds_YTD`] || 0) + ytdValue?.rows?.[0]?.tds;
                YTD.any_other_deduction_YTD = (YTD[`any_other_deduction_YTD`] || 0) + ytdValue?.rows?.[0]?.any_other_deduction;
                // YTD.pTaxAmount_YTD = (YTD[`pTaxAmount_YTD`] || 0) + ytdValue?.rows?.[0]?.pTaxAmount;
                // ytdValue?.rows?.[0]?.allowance?.forEach(item => {
                //     YTD[`${item.allowance_name}_YTD`] = (YTD[`${item.allowance_name}_YTD`] || 0) + item.allowance_value;
                // });
                ytdRow?.allowance?.forEach(item => {
                    allowancesYTD[item.allowance_name] = (allowancesYTD[item.allowance_name] || 0) + (item.allowance_value || 0);
                });
            }


        }

        const formattedAllowancesYTD = Object.entries(allowancesYTD).map(([name, value]) => ({
            allowance_name: name,
            allowance_value_YTD: value
        }));

        if (payslip?.rows?.[0]) {
            payslip.rows[0] = {
                ...payslip?.rows?.[0],
                ...YTD,
                allowances_YTD: formattedAllowancesYTD
            }
        }
        return payslip?.rows.length === 0 ? null : payslip?.rows?.[0];
    }

    async attendance(org, month, year, order_type) {
        console.log("attendance=");

        const [attendanceDetails, totalEmployee, newJoineeEmployeeCount, orgDetails, leftEmployees, getEmployeeByGender] = await Promise.all([
            this.getAllAttendance(org, month, year, order_type),
            this.getTotalEmployee(org),
            this.newJoineeEmployee(org, month, year),
            this.getOrgDetails(org),
            this.getTotalLeftEmployee(org, month, year),
            this.getEmployeeByGender(org),
        ]);
        // return attendanceDetails;
        let statistics = {
            totalNewEmployees: newJoineeEmployeeCount?.rows.length > 0 ? newJoineeEmployeeCount?.rows[0].new_joinees : 0,
            totalSalariedEmployees: 0,
            totalWagesEmployees: 0,
            totalEpfMembers: 0,
            totalEsiMembers: 0,
            totalPtaxUnderEmployees: 0,
            totalGrossWages: 0,
            totalEpfCoverGrossWages: 0,
            totalEpfNotCoverGrossWages: 0,
            totalEsiCoveredWages: 0,
            totalNotEsiCoveredWages: 0,
            totalEpfContribution: 0,
            totalEsiContribution: 0,
            totalPtaxAmount: 0,
            totalAdvanceAmount: 0,
            totalNetAmountPayable: 0,
            totalOnLeaveEmployees: 0,
            totalMaleEmployees: 0,
            totalFemaleEmployees: 0,
            totalOtherEmployees: 0
        };

        // salaryRes?.rows.forEach(data => {
        //     statistics.totalGrossWages += data?.gross_salary || 0;
        //     statistics.totalAdvanceAmount += data?.advance_amount || 0;
        //     statistics.totalNetAmountPayable += data?.payable_salary || 0;

        //     if (data.epf_amount != 0) {
        //         statistics.totalEpfContribution += data?.epf_amount || 0;
        //         statistics.totalEpfCoverGrossWages += data?.epf_wages || 0;
        //         statistics.totalEpfMembers++;
        //     } else {
        //         statistics.totalEpfNotCoverGrossWages += data?.gross_salary || 0;
        //     }

        //     if (data.esi_amount != 0) {
        //         statistics.totalEsiContribution += data?.esi_amount || 0;
        //         statistics.totalEsiCoveredWages += data?.esi_wages || 0;
        //         statistics.totalEsiMembers++;
        //     } else {
        //         statistics.totalNotEsiCoveredWages += data?.gross_salary || 0;
        //     }

        //     if (data.pTaxAmount != 0) {
        //         statistics.totalPtaxAmount += data?.pTaxAmount || 0;
        //         statistics.totalPtaxUnderEmployees++;
        //     }

        //     if (data?.payable_days <= 0) {
        //         statistics.totalOnLeaveEmployees++;
        //     }
        // });

        totalEmployee?.rows.forEach(employee => {
            if (employee.salary_type === "salary") {
                statistics.totalSalariedEmployees += parseInt(employee.active_count, 10);
            } else if (employee.salary_type === "wages") {
                statistics.totalWagesEmployees += parseInt(employee.active_count, 10);
            }
        });

        getEmployeeByGender?.rows.forEach(employee => {
            const count = parseInt(employee.active_count, 10) || 0;
            if (employee?.gender === "male") {
                statistics.totalMaleEmployees += count;
            } else if (employee?.gender === "female") {
                statistics.totalFemaleEmployees += count;
            } else {
                statistics.totalOtherEmployees += count;
            }
        });

        return {
            attendance: attendanceDetails?.rows,
            org_details: orgDetails?.rows[0],
            additional_details: {
                total_employee: statistics.totalSalariedEmployees + statistics.totalWagesEmployees,
                total_new_employees: Number(statistics?.totalNewEmployees) || 0,
                total_salaried_employees: statistics.totalSalariedEmployees,
                total_wages_employees: statistics.totalWagesEmployees,
                total_left_employees: Number(leftEmployees?.rows[0]?.inactive_count) || 0,
                total_on_leave_employee: statistics.totalOnLeaveEmployees,
                total_epf_member: statistics.totalEpfMembers,
                total_esi_member: statistics.totalEsiMembers,
                total_ptax_under_employee: statistics.totalPtaxUnderEmployees,
                total_male_emp: statistics.totalMaleEmployees,
                total_female_emp: statistics.totalFemaleEmployees,
                total_others_emp: statistics.totalOtherEmployees,
                total_gross_wages: statistics.totalGrossWages,
                total_epf_cover_gross_wages: statistics.totalEpfCoverGrossWages,
                total_epf_not_cover_gross_wages: statistics.totalEpfNotCoverGrossWages,
                total_esi_covered_wages: statistics.totalEsiCoveredWages,
                total_not_esi_covered_wages: statistics.totalNotEsiCoveredWages,
                total_epf_contribution: statistics.totalEpfContribution,
                total_esi_contribution: statistics.totalEsiContribution,
                total_ptax_amount: statistics.totalPtaxAmount,
                total_advance_amount: statistics.totalAdvanceAmount,
                total_net_amount_payable_after_deduction: statistics.totalNetAmountPayable
            },
            // headers: await this.salaryReportHeaders()
        };
    }

    async getAllSalary(org, month, year, salary_type, page, limit, search, order_type, dept_id) {
        console.log(dept_id,"dept_iddept_iddept_iddept_iddept_iddept_id")
        let salaryQuery = `
            SELECT 
                salary.*, 
                jsonb_build_object(
                    'employee_code', employees.employee_code,
                    'department', 
                        (SELECT dept_name FROM departments WHERE dept_id = employees.department_id),
                    'designation', 
                        (SELECT designation_name FROM designations WHERE designation_id = employees.designation_id),
                    'employment_type', employees.employment_type,
                    'age', EXTRACT(YEAR FROM age(employees.date_of_birth)),  
                    'salary_type', employee_benefits.salary_type,
                    'uan_no', employee_statutories.uan_no,
                    'epf_no', employee_statutories.epf_id_ac_no
                ) AS employees,
                jsonb_build_object(
                    'present_days', monthly_attendance.present_days
                ) AS attendance
            FROM salary
            LEFT JOIN employees ON salary.employee_id = employees.employee_id
            LEFT JOIN employee_benefits ON salary.employee_id = employee_benefits.employee_id
            LEFT JOIN employee_statutories ON salary.employee_id = employee_statutories.employee_id
            LEFT JOIN monthly_attendance ON salary.employee_id = monthly_attendance.employee_id
            WHERE salary.org_id = $1 
            AND salary.month = $2 
            AND salary.year = $3 
            AND monthly_attendance.month = $2 
            AND monthly_attendance.year = $3 
           
        `;

        let queryParams = [org?.org_id, month, year];
        if (salary_type) {
            salaryQuery += ` AND employee_benefits.salary_type = $${queryParams.length + 1}`;
            queryParams.push(salary_type);
        }

        if (dept_id === null) {
            salaryQuery += ` AND employees.department_id IS NULL`; 
        } else if (dept_id) {
            salaryQuery += ` AND employees.department_id = $${queryParams.length + 1}`;
            queryParams.push(dept_id);
        }

        if (search) {
            salaryQuery += ` AND salary.employee_name ILIKE $${queryParams.length + 1}`;
            queryParams.push(`%${search}%`);
        }
        let count = await pool.query(salaryQuery, queryParams);
        if (page && limit) {

            salaryQuery += ` LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`;
            queryParams.push(limit, (page - 1) * limit);
        }

        if (order_type) {
            salaryQuery += ` ORDER BY salary.employee_name ASC`;
        }

        let salary = await pool.query(salaryQuery, queryParams);


        return { salary: salary, count: count.rowCount };
    }


    async getTotalEmployee(org) {
        const query = `
            SELECT
                COUNT(*) AS active_count,
                employee_benefits.salary_type AS salary_type
            FROM 
                employees 
            LEFT JOIN 
                employee_benefits
            ON 
                employee_benefits.employee_id = employees.employee_id
            WHERE 
                employees.status = 'active' 
                AND employees.org_id = $1 
                AND employees.user_id <> $2
            GROUP BY 
                employee_benefits.salary_type
        `;
        return await pool.query(query, [org?.org_id, org?.user_id]);
    }


    async newJoineeEmployee(org, month, year) {
        const query = `
            SELECT COUNT(*) AS new_joinees
            FROM employees
            WHERE 
                DATE_TRUNC('month', join_date) = DATE_TRUNC('month', TO_DATE($3 || '-' || $2, 'YYYY-MM')) 
            AND employees.status = 'active' 
            AND employees.org_id = $1 
            AND employees.user_id <> $4
        `;

        return await pool.query(query, [org?.org_id, month, year, org?.user_id]);
    }

    async getTotalLeftEmployee(org, month, year) {
        const query = `
            SELECT
                COUNT(*) AS inactive_count
            FROM 
                employees
            LEFT JOIN 
                exit_formalities
            ON
                exit_formalities.employee_id = employees.employee_id
            WHERE 
                employees.status = 'inactive' 
                AND employees.org_id = $1 
                AND employees.user_id <> $2
                AND EXTRACT(MONTH FROM exit_formalities.settlement_date) = $3
                AND EXTRACT(YEAR FROM exit_formalities.settlement_date) = $4;
        `;
        return await pool.query(query, [org?.org_id, org?.user_id, month, year]);
    }

    async getOrgDetails(org) {
        const query = `
            SELECT
                og.org_id as organization_id,
                og.org_name,
                og.email,
                og.phone,
                og.landline,
                og.address,
                og.locality,
                og.city,
                (SELECT 
                        state_name
                    FROM 
                        indian_states
                    WHERE 
                        state_id = og.state
                ) AS state,
                og.country,
                og.pincode,
                og.logo,
                og.landmark,
                og.path,
                epf_og.epf_organization_status,
                epf_og.epf_organization_master
            FROM 
                organizations AS og
            INNER JOIN epf_organizations AS epf_og 
                ON epf_og.org_id = og.org_id
            WHERE 
                og.org_id = $1
        `;
        return await pool.query(query, [org?.org_id]);
    }


    async getEmployeeByGender(org) {
        const query = `
        SELECT
            COUNT(*) AS active_count,
            gender
        FROM 
            employees 
        WHERE 
            employees.status = 'active' 
            AND employees.org_id = $1 
            AND employees.user_id <> $2
        GROUP BY 
            gender
    `;
        return await pool.query(query, [org?.org_id, org?.user_id]);
    }

    async salaryReportHeaders() {
        return [
            "SL NO",
            "E-CODE",
            "NAME",
            "Employee Type",
            "AMOUNT",
            "DRAWN AS",
            "UAN PAYABLE",
            "DAYS",
            "EARNING",
            "TOTAL EARNING (A)",
            {
                header: "DEDUCTION",
                subHeaders: [
                    "EE EPF",
                    "EE ESI",
                    "P-TAX",
                    "ADV REPAYMENT",
                    "LOAN RECOVERY AMT",
                    "CANTEEN",
                ],
            },
            "TOTAL DEDUCTION (B)",
            "NET PAY (A-B)",
            "REMARKS",
        ];
    }

    async getSalaryByEmployee(empId, org, month, year) {
        console.log("===", empId, org, month, year);

        const salaryQuery = `
            SELECT 
                salary.*,
                jsonb_build_object(
                    'employee_code', employees.employee_code,
                    'join_date', employees.join_date,
                    'department',
                        (
                            SELECT 
                                dept_name
                            FROM 
                                departments
                            WHERE 
                                dept_id=employees.department_id
                        ),
                                 
                    'designation', 
                        (
                            SELECT 
                                designation_name
                            FROM 
                                designations
                            WHERE 
                                designation_id=employees.designation_id
                        ),
                    'employment_type', employees.employment_type,
                    'salary_type', employee_benefits.salary_type,
                    'uan_no', employee_statutories.uan_no,
                    'uan_no', employee_statutories.uan_no,
                    'esic_insurance_number', employee_statutories.esic_insurance_number,
                    'epf_id_ac_no', employee_statutories.epf_id_ac_no,
                    'bank_name', employee_statutories.bank_name,
                    'branch_name', employee_statutories.branch_name,
                    'account_number', employee_statutories.account_number,
                    'ifsc_code', employee_statutories.ifsc_code,
                    'document_type', kyc_additional_info.document_type,
                    'document_number', (
                                        SELECT
                                            document_number 
                                        FROM 
                                            kyc_additional_info 
                                        WHERE 
                                            employee_id = salary.employee_id 
                                            AND document_type = 'PAN Card' 
                                        LIMIT 1
                                        )
                ) AS employees,

                jsonb_build_object(
                    'month_days', monthly_attendance.month_days,
                    'payable_days', monthly_attendance.payable_days,
                    'ncp_days', monthly_attendance.ncp_days,
                    'total_weekly_off', monthly_attendance.total_weekly_off,
                    'declared_holiday', monthly_attendance.declared_holiday,
                    'total_payable_leave', monthly_attendance.total_payable_leave,
                    'ot_hours', monthly_attendance.ot_hours
                ) AS attendance_info,

                jsonb_build_object(
                    'org_name',organizations.org_name,
                    'email',organizations.email,
                    'phone',organizations.phone,
                    'landline',organizations.landline,
                    'address',organizations.address,
                    'locality',organizations.locality,
                    'city',organizations.city,
                    'state',
                    (SELECT 
                                state_name
                            FROM 
                                indian_states
                            WHERE 
                                state_id=organizations.state
                                ),
                    'country',organizations.country,
                    'pincode',organizations.pincode,
                    'logo',organizations.logo,
                    'landmark',organizations.landmark,
                    'path',organizations.path 
                ) AS organization_info
            FROM 
                salary
                LEFT JOIN employees ON salary.employee_id = employees.employee_id
                LEFT JOIN employee_benefits ON salary.employee_id = employee_benefits.employee_id
                LEFT JOIN employee_statutories ON salary.employee_id = employee_statutories.employee_id
                LEFT JOIN kyc_additional_info ON salary.employee_id = kyc_additional_info.employee_id
                LEFT JOIN monthly_attendance ON salary.employee_id = monthly_attendance.employee_id
                LEFT JOIN organizations ON salary.org_id = organizations.org_id

            WHERE salary.employee_id = $1 AND salary.org_id = $2 AND salary.month = $3 AND salary.year = $4
            limit 1

        `;
        return await pool.query(
            salaryQuery, [empId, org?.org_id, month, year]
        )
    }

    async getAllAttendance(org, month, year, order_type) {
        let attendanceQuery = `
            SELECT
                monthly_attendance.*,
            COALESCE(
                (SELECT COUNT(*) 
                FROM 
                    attendance 
                WHERE
                     employee_id = monthly_attendance.employee_id 
                    AND status = 'CL'
                ), 0
            ) AS total_cl,
            COALESCE(
                (SELECT COUNT(*) 
                FROM 
                    attendance 
                WHERE
                     employee_id = monthly_attendance.employee_id 
                    AND status = 'SL'
                ), 0
            ) AS total_sl,
            COALESCE(
                (SELECT COUNT(*) 
                FROM 
                    attendance 
                WHERE
                     employee_id = monthly_attendance.employee_id 
                    AND status = 'PL'
                ), 0
            ) AS total_pl,
            COALESCE(
                (SELECT COUNT(*) 
                FROM 
                    attendance 
                WHERE
                     employee_id = monthly_attendance.employee_id 
                    AND status = 'LOP'
                ), 0
            ) AS total_lop,
            COALESCE(
                (SELECT COUNT(*) 
                FROM 
                    attendance 
                WHERE
                     employee_id = monthly_attendance.employee_id 
                    AND status = 'Sanction Leave'
                ), 0
            ) AS total_sanction_leave,

            jsonb_build_object(
                    'first_name', employees.first_name,
                    'last_name', employees.last_name,
                    'employee_code', employees.employee_code,
                    'join_date', employees.join_date,
                    'department',
                        (
                            SELECT 
                                dept_name
                            FROM 
                                departments
                            WHERE 
                                dept_id=employees.department_id
                        ),
                                 
                    'designation', 
                        (
                            SELECT 
                                designation_name
                            FROM 
                                designations
                            WHERE 
                                designation_id=employees.designation_id
                        ),
                    'employment_type', employees.employment_type
                ) AS employees

            FROM
                monthly_attendance
                LEFT JOIN employees ON monthly_attendance.employee_id = employees.employee_id
                
            WHERE
                monthly_attendance.org_id= $1 AND month= $2 AND year= $3

        `;

        if (order_type) {

            attendanceQuery += ` ORDER BY employees.first_name ASC`
        }
        return await pool.query(attendanceQuery, [org?.org_id, month, year])
    }

    async epf(org, month, year, page, limit, search, order_type) {
        let pageLimit = page || null
        let Limit = limit || null
        let salary_response = []
        let salary_type = ""
        const [salaryRes, totalEmployee, newJoineeEmployeeCount, orgDetails, leftEmployees, getEmployeeByGender] = await Promise.all([
            this.getAllSalary(org, month, year, salary_type, pageLimit, Limit, search, order_type),
            this.getTotalEmployee(org),
            this.newJoineeEmployee(org, month, year),
            this.getOrgDetails(org),
            this.getTotalLeftEmployee(org, month, year),
            this.getEmployeeByGender(org)
        ]);
        let statistics = {
            totalNewEmployees: newJoineeEmployeeCount?.rows.length > 0 ? newJoineeEmployeeCount?.rows[0].new_joinees : 0,
            totalSalariedEmployees: 0,
            totalWagesEmployees: 0,
            totalEpfMembers: 0,
            totalEsiMembers: 0,
            totalPtaxUnderEmployees: 0,
            totalGrossWages: 0,
            totalEpfCoverGrossWages: 0,
            totalEpfNotCoverGrossWages: 0,
            totalEsiCoveredWages: 0,
            totalNotEsiCoveredWages: 0,
            totalEpfContribution: 0,
            totalEsiContribution: 0,
            totalPtaxAmount: 0,
            totalAdvanceAmount: 0,
            totalNetAmountPayable: 0,
            totalOnLeaveEmployees: 0,
            totalMaleEmployees: 0,
            totalFemaleEmployees: 0,
            totalOtherEmployees: 0,
            totalEmployeersContribution: 0
        };

        salaryRes.salary?.rows.forEach(data => {
            //eps Calculations bhoyanok
            if (data.epf_amount != 0) {
                // data.eps = Number((Number(data.epf_wages) * (8.33/100)).toFixed(2));
                // data.epf =Number(( Number(data.epf_wages) * (13/100) - Number(data.epf_wages) * (8.33/100)).toFixed(2))
                salary_response.push(data);
            }
            statistics.totalGrossWages += data?.gross_salary || 0;
            statistics.totalAdvanceAmount += data?.advance_amount || 0;
            statistics.totalNetAmountPayable += data?.payable_salary || 0;
            if (data.epf_amount != 0) {
                statistics.totalEpfContribution += data?.epf_amount || 0;
                statistics.totalEpfCoverGrossWages += data?.epf_wages || 0;
                statistics.totalEmployeersContribution += data?.ee_epf_amount || 0
                statistics.totalEpfMembers++;
            } else {
                statistics.totalEpfNotCoverGrossWages += data?.gross_salary || 0;
            }



            if (data.esi_amount != 0) {
                statistics.totalEsiContribution += data?.esi_amount || 0;
                statistics.totalEsiCoveredWages += data?.esi_wages || 0;
                statistics.totalEsiMembers++;
            } else {
                statistics.totalNotEsiCoveredWages += data?.gross_salary || 0;
            }

            if (data.pTaxAmount != 0) {
                statistics.totalPtaxAmount += data?.pTaxAmount || 0;
                statistics.totalPtaxUnderEmployees++;
            }

            if (data?.payable_days <= 0) {
                statistics.totalOnLeaveEmployees++;
            }
        });

        totalEmployee?.rows.forEach(employee => {
            if (employee.salary_type === "salary") {
                statistics.totalSalariedEmployees += parseInt(employee.active_count, 10);
            } else if (employee.salary_type === "wages") {
                statistics.totalWagesEmployees += parseInt(employee.active_count, 10);
            }

            console.log(totalEmployee?.rows);

        });

        getEmployeeByGender?.rows.forEach(employee => {
            const count = parseInt(employee.active_count, 10) || 0;
            if (employee?.gender === "male") {
                statistics.totalMaleEmployees += count;
            } else if (employee?.gender === "female") {
                statistics.totalFemaleEmployees += count;
            } else {
                statistics.totalOtherEmployees += count;
            }
        });

        let epf_organization_status = orgDetails?.rows[0].epf_organization_status;
        let epf_organization_master = orgDetails?.rows[0].epf_organization_master;
        let ee_epf_status;
        if (epf_organization_status == "10%") {
            ee_epf_status = 10 / 100;
            if (epf_organization_master?.includes(2)) {
                ee_epf_status = 11 / 100;
            }
        }

        if (epf_organization_status == "12%") {
            ee_epf_status = 12 / 100;
            if (epf_organization_master?.includes(2)) {
                ee_epf_status = 13 / 100;
            }
        }
        return {
            salary: salary_response,
            count: salary_response.length,
            pagesNumber: Math.round(salary_response.length / limit),
            org_details: orgDetails?.rows[0],
            additional_details: {
                total_employee: statistics.totalSalariedEmployees + statistics.totalWagesEmployees,
                total_salaried_employees: statistics.totalSalariedEmployees,
                total_new_employees: Number(statistics?.totalNewEmployees) || 0,
                total_wages_employees: statistics.totalWagesEmployees,
                total_left_employees: Number(leftEmployees?.rows[0]?.inactive_count) || 0,
                total_on_leave_employee: statistics.totalOnLeaveEmployees,
                total_epf_member: statistics.totalEpfMembers,
                total_esi_member: statistics.totalEsiMembers,
                total_gross_wages: statistics.totalGrossWages,
                total_epf_cover_gross_wages: statistics.totalEpfCoverGrossWages,
                total_epf_not_cover_gross_wages: statistics.totalEpfNotCoverGrossWages,
                total_epf_contribution: statistics.totalEpfContribution,
                total_eps_employeer_contribution: (Number(Number(statistics.totalEpfCoverGrossWages) * (8.33 / 100)).toFixed(2)),
                total_epf_employeer_contribution: Number(((Number(statistics.totalEpfCoverGrossWages) * ee_epf_status) - (Number(statistics.totalEpfCoverGrossWages) * (8.33 / 100))).toFixed(2)),

            }
            // headers: await this.salaryReportHeaders()
        };
    }

    async esi(org, month, year, page, limit, search, order_type) {
        let pageLimit = page || null
        let Limit = limit || null
        let salary_response = []
        let salary_type = ""
        const [salaryRes, totalEmployee, newJoineeEmployeeCount, orgDetails, leftEmployees, getEmployeeByGender] = await Promise.all([
            this.getAllSalary(org, month, year, salary_type, pageLimit, Limit, search),
            this.getTotalEmployee(org),
            this.newJoineeEmployee(org, month, year),
            this.getOrgDetails(org),
            this.getTotalLeftEmployee(org, month, year),
            this.getEmployeeByGender(org)
        ]);
        let statistics = {
            totalNewEmployees: newJoineeEmployeeCount?.rows.length > 0 ? newJoineeEmployeeCount?.rows[0].new_joinees : 0,
            totalSalariedEmployees: 0,
            totalWagesEmployees: 0,
            totalEpfMembers: 0,
            totalEsiMembers: 0,
            totalNonEsiMembers: 0,
            totalEsicArrear: 0,
            // totalEsiEmployeesContribution:0,
            totalEsiEmployeerContribution: 0,
            totalPtaxUnderEmployees: 0,
            totalGrossWages: 0,
            totalEpfCoverGrossWages: 0,
            totalEpfNotCoverGrossWages: 0,
            totalEsiCoveredWages: 0,
            totalNotEsiCoveredWages: 0,
            totalEpfContribution: 0,
            totalEsiContribution: 0,
            totalPtaxAmount: 0,
            totalAdvanceAmount: 0,
            totalNetAmountPayable: 0,
            totalOnLeaveEmployees: 0,
            totalMaleEmployees: 0,
            totalFemaleEmployees: 0,
            totalOtherEmployees: 0,
            totalEmployeersContribution: 0
        };

        salaryRes.salary?.rows.forEach(data => {
            //eps Calculations bhoyanok
            if (data.esi_amount != 0) {
                data.esi_employees_contribution = data.esi_amount;
                data.esi_employeer_contribution = data.ee_esi_amount;
                salary_response.push(data);
            }
            statistics.totalGrossWages += data?.gross_salary || 0;
            statistics.totalAdvanceAmount += data?.advance_amount || 0;
            statistics.totalNetAmountPayable += data?.payable_salary || 0;
            // if (data.epf_amount != 0) {
            //     statistics.totalEpfContribution += data?.epf_amount || 0;
            //     statistics.totalEpfCoverGrossWages += data?.epf_wages || 0;
            //     statistics.totalEmployeersContribution += data?.ee_epf_amount || 0
            //     statistics.totalEpfMembers++;
            // } else {
            //     statistics.totalEpfNotCoverGrossWages += data?.gross_salary || 0;
            // }



            if (data.esi_amount != 0) {
                statistics.totalEsiContribution += data?.esi_amount || 0;
                statistics.totalEsiCoveredWages += data?.esi_wages || 0;
                statistics.totalEsicArrear += data?.esic_arrear || 0;
                statistics.totalEsiEmployeerContribution += data.ee_esi_amount || 0;
                statistics.totalEsiMembers++;
            } else {
                statistics.totalNonEsiMembers++;
                statistics.totalNotEsiCoveredWages += data?.gross_salary || 0;
            }

            if (data.pTaxAmount != 0) {
                statistics.totalPtaxAmount += data?.pTaxAmount || 0;
                statistics.totalPtaxUnderEmployees++;
            }

            if (data?.payable_days <= 0) {
                statistics.totalOnLeaveEmployees++;
            }
        });

        totalEmployee?.rows.forEach(employee => {
            if (employee.salary_type === "salary") {
                statistics.totalSalariedEmployees += parseInt(employee.active_count, 10);
            } else if (employee.salary_type === "wages") {
                statistics.totalWagesEmployees += parseInt(employee.active_count, 10);
            }

            console.log(totalEmployee?.rows);

        });

        getEmployeeByGender?.rows.forEach(employee => {
            const count = parseInt(employee.active_count, 10) || 0;
            if (employee?.gender === "male") {
                statistics.totalMaleEmployees += count;
            } else if (employee?.gender === "female") {
                statistics.totalFemaleEmployees += count;
            } else {
                statistics.totalOtherEmployees += count;
            }
        });

        return {
            salary: salary_response,
            count: salary_response.length,
            pagesNumber: Math.round(salary_response.length / limit),
            org_details: orgDetails?.rows[0],
            additional_details: {
                total_employee: statistics.totalSalariedEmployees + statistics.totalWagesEmployees,
                total_salaried_employees: statistics.totalSalariedEmployees,
                // total_new_employees: Number(statistics?.totalNewEmployees) || 0,
                total_wages_employees: statistics.totalWagesEmployees,
                // total_left_employees: Number(leftEmployees?.rows[0]?.inactive_count) || 0,
                total_on_leave_employee: statistics.totalOnLeaveEmployees,
                // total_epf_member: statistics.totalEpfMembers,
                total_esi_member: statistics.totalEsiMembers,
                total_non_esi_members: statistics.totalNonEsiMembers,
                total_esic_arrear: statistics.totalEsicArrear,
                total_gross_wages: statistics.totalGrossWages,
                total_esi_covered_wages: statistics.totalEsiCoveredWages,
                total_not_esi_covered_wages: statistics.totalNotEsiCoveredWages,
                total_esi_employees_contribution: statistics.totalEsiContribution,
                total_esi_employeer_contribution: statistics.totalEsiEmployeerContribution,
            }
            // headers: await this.salaryReportHeaders()
        };
    }

    async getYTDByEmployee(empId, org, month, year) {
        const salaryQuery = `
                SELECT 
                    payable_basic_salary,
                    allowance,
                    epf_amount,
                    esi_amount,
                    ot_amount,
                    salary."pTaxAmount",
                    bonus_amount,
                    incentive_amount,
                    any_other_amt,
                    canteen,
                    tds,
                    any_other_deduction
                FROM 
                    salary
                WHERE employee_id = $1 AND org_id = $2 AND month = $3 AND year = $4
                limit 1

        `;
        console.log(salaryQuery, "salaryQuery=");

        return await pool.query(
            salaryQuery, [empId, org?.org_id, month, year]
        )
    }

    async monthCal(months) {
        let starting_month = 4
        let month = months;
        if (month == 1) {
            month = 12 + month;
        }
        if (month == 2) {
            month = 12 + month;
        }
        if (month == 3) {
            month = 12 + month;
        }
        let arr = []
        let k = 1
        for (let i = starting_month; i <= month; i++) {
            arr.push(i > 12 ? k && k++ : i)
        }
        return arr;
    }
}

module.exports = ReportRepository;
