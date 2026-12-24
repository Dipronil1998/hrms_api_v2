const { where } = require("sequelize");
const { pool } = require("../../../helper/queryHelper")

class SalaryRepository {
    constructor({ databasePg, prisma }) {
        this.db = databasePg.getDbContext();
        this.prisma = prisma;
    }

    async getAttendanceInfo(month, year, org_id) {

        // console.log(this.prisma);

        const monthlyAttendanceData = await this.prisma.monthly_attendance.findMany({
            where: {
                month: Number(month),
                year: Number(year),
                org_id: Number(org_id),
                is_approve: true
            },
            include: {
                employees: {
                    select: {
                        employee_id: true,
                        employee_code: true,
                        first_name: true,
                        last_name: true,
                        employee_benefits: true,
                        employee_allowences: true,
                        employee_statutories: true,
                    },
                    // include: {
                    //     employee_benefits:true
                    // }

                },
                organizations: {
                    select: {
                        org_id: true,
                        org_name: true,
                        registration_type: true,
                        email: true,
                        phone: true,
                        status: true,
                        logo: true,
                        address: true,
                        locality: true,
                        city: true,
                        state: true,
                        country: true,
                        pincode: true,
                        is_allow_lwf: true,
                        org_esi: true,
                        epf_organizations: true,
                        org_ptaxs: true,
                        indian_states: {
                            select: {
                                state_name: true,
                            },
                        },
                    }
                }
            }
        })

        // console.log("employeeinformations==", monthlyAttendanceData, "monthlyAttendanceData=="
        //     , monthlyAttendanceData[0].employees.employee_benefits
        //     , monthlyAttendanceData[0].employees.employee_allowences
        // );
        return monthlyAttendanceData;

    }

    async labourWelfareDetails(month, state) {
        let fullmonth;
        let whereCond = {
            state_id: state
        }
        switch (month) {
            case 1:
                fullmonth = "January";
                break;
            case 2:
                fullmonth = "February";
                break;
            case 3:
                fullmonth = "March";
                break;
            case 4:
                fullmonth = "April";
                break;
            case 5:
                fullmonth = "May";
                break;
            case 6:
                fullmonth = "June";
                break;
            case 7:
                fullmonth = "July";
                break;
            case 8:
                fullmonth = "August";
                break;
            case 9:
                fullmonth = "September";
                break;
            case 10:
                fullmonth = "October";
                break;
            case 11:
                fullmonth = "November";
                break;
            case 12:
                fullmonth = "December";
                break;
        }
        if (fullmonth) {
            whereCond.OR = [
                { first_deduction_month: fullmonth },
                { second_deduction_month: fullmonth },
            ]

        }
        const lwf = await this.prisma.labour_welfare_funds.findFirst({
            where: whereCond
        });
        return lwf;

    }

    async priviousDeductionEsi(whereCound) {
        const esiDeduction = await this.prisma.salary.findFirst({
            where: whereCound
        });

        return esiDeduction || 0
    }

    async ptaxDetails(ptaxState, ptaxSession) {
        let whereCound = {
            state_id: ptaxState,
            ptax_id: ptaxSession
        }
        const ptax = await this.prisma.ptaxs.findFirst({
            where: whereCound
        });

        return ptax || []
    }

    async generateSalary(month, year, org_id, employeeinformations) {
        console.log("repository==");

        const [deleteSalary, generateSalary] = await prisma.$transaction(async (prisma) => {

            const deleteSalary = await prisma.salary.deleteMany({
                where: {
                    month: Number(month),
                    year: Number(year),
                    org_id: Number(org_id),
                },
            });

            const generateSalary = await prisma.salary.createMany({
                data: employeeinformations,
            });

            return [deleteSalary, generateSalary]
        })

        return generateSalary

    }

    async getGeneratedSalary(month, year, org_id, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {

        let whereCond = {
            month: Number(month),
            year: Number(year),
            org_id: Number(org_id),
        }
        if (search) {
            whereCond.OR = [
                { employee_name: { contains: search, mode: 'insensitive' } },
                { employee_code: { contains: search, mode: 'insensitive' } },
                !isNaN(Number(search)) ? { CTC_salary: { equals: Number(search) } } : null,
                !isNaN(Number(search)) ? { payable_salary: { equals: Number(search) } } : null,
                !isNaN(Number(search)) ? { gross_salary: { equals: Number(search) } } : null,
            ].filter(Boolean);
        }
        console.log(whereCond, "where==");

        const currentPage = Number(page) || 1;
        const limit = Number(pageLimit) || 10;
        const skip = (currentPage - 1) * limit;

        const orderBy = orderByColumn
            ? { [orderByColumn]: orderByDirection || 'asc' }
            : { createdAt: 'desc' };


        const salaries = await this.prisma.salary.findMany({
            where: whereCond,
            include: {
                employees: {
                    select: {
                        employee_id: true,
                        employee_code: true,
                        first_name: true,
                        last_name: true,
                        department_id: true,
                        designation_id: true,
                        gender: true,
                        employee_benefits: true,
                        departments: true,
                        designations: true,
                    }
                },
                monthly_attendance: {
                    select: {
                        present_days: true
                    }
                }
            },
            skip,
            take: limit,
            orderBy,
        })

        const totalRecords = await this.prisma.salary.count({
            where: whereCond,
        });

        const totalPages = Math.ceil(totalRecords / limit);

        return {
            data: salaries,
            metadata: {
                totalRecords,
                totalPages,
                currentPage,
                pageLimit: limit,
            },
        };
    }

    async findSalaryById(org_id, salaryId) {
        return await this.db.findOne("salary", {
            where: {
                org_id: org_id,
                salary_id: salaryId
            },
        })
    }
    async updateGeneratedSalary(data, org_id, salaryId) {
        console.log(data, "data=");
        const salaryUpdate = await this.prisma.salary.update({
            where: {
                org_id: org_id,
                salary_id: Number(salaryId)
            },
            data: data
        })
        return salaryUpdate
        // return await this.db.update("salary", data, {
        //     where: {
        //         org_id: org_id,
        //         salary_id: salaryId
        //     },
        // })
    }

    async deleteGeneratedSalary(month, year, org_id) {
        console.log(month, year, org_id, "===");

        const deleteSalary = await pool.query(`
        DELETE 
            FROM salary
        WHERE 
            org_id= ${org_id} and month= ${month} and year= ${year}
        `)

        return deleteSalary;
    }

    async approveGeneratedSalary(month, year, org_id) {
        console.log(month, year, org_id, "====");

        const approveSalary = await pool.query(`
        UPDATE 
            salary
        SET
            is_approve= true
        WHERE 
            org_id= ${org_id} and month= ${month} and year= ${year} and is_approve= false;
        `)

        return approveSalary;
    }
}

module.exports = SalaryRepository