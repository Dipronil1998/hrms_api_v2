const { logger } = require('../../../infrastructure/logging/logger');

class OrganizationRepository {
  constructor({ databasePg, prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async createOrganization(organizationdata, leave_type_ids) {
    try {

      const orgs = await this.db.create('organizations', organizationdata);
      const branchData = {
        org_id: orgs?.org_id,
        branch_name: "Main",
        contact_number: orgs?.phone,
        contact_person: "Main",
        email: orgs?.email,
        date_of_est: null,
        address: orgs.address ? orgs.address : "",
        locality: orgs.locality ? orgs.locality : "",
        city: orgs.city ? orgs.city : "",
        state: 1,
        country: orgs.country ? orgs.country : "",
        pincode: orgs.pincode ? orgs.pincode : "",
        landmark: orgs.landmark ? orgs.landmark : "",
        status: true
      }

      const allowanceData = {
        org_id: orgs?.org_id,
        allowance_name: "Others",
        slug: "others",
        allowance_type: "fixed",
        allowance_value: 0,
        no_work_no_pay: false,
        is_esi_wages: false,
        is_epf_wages: false,
        status: true,
        is_default: true
      }

      const leaveData = leave_type_ids.reduce((acc, cur) => {
        acc.push({
          org_id: orgs?.org_id,
          leave_type_id: cur,
        })
        return acc;
      }, [])

      console.log(organizationdata, "organizationdata==", leaveData);

      await this.db.create('org_branches', branchData);
      await this.db.create('allowances', allowanceData);
      await this.prisma.org_leave_policies.createMany({
        data: leaveData
      });

      return orgs;
    } catch (error) {
      logger.error('Failed to create Organization', {
        error: error.message || error.error,
        organizationdata,
      });
      throw error;
    }
  }


  async updateOrganization(organizationData, userData) {
    try {
      organizationData = { ...organizationData, phone: String(organizationData.phone) }
      return await this.prisma.organizations.update({
        where: {
          org_id: userData?.org_id,
        },
        data: organizationData,
      });
    } catch (error) {
      logger.error('Failed to update Organization', {
        error: error.message || error.error,
        organizationData,
      });
      throw error;
    }
  }


  async createOrganizationOwner(orgOwnerData) {
    try {
      return await this.db.create('org_owners', orgOwnerData);
    } catch (error) {
      logger.error('Failed to create Organization Owner', {
        error: error.message || error.error,
        orgOwnerData,
      });
      throw error;
    }
  }

  async findOrganizationByUserId(userId) {
    return this.db.findOne('employees', { where: { user_id: userId } });
  }

  async createOrganizationAct(organizationActData) {
    try {
      return await this.db.bulkCreate('org_acts', organizationActData);
    } catch (error) {
      logger.error('Failed to create Organization Act', {
        error: error.message || error.error,
        organizationActData,
      });
      throw error;
    }
  }

  async createOrganizationBranch(branchData) {
    try {
      return await this.db.create('org_branches', branchData);
    } catch (error) {
      logger.error('Failed to create Organization Branch', {
        error: error.message || error.error,
        branchData,
      });
      throw error;
    }
  }

  async findOrganizationBranch(orgId) {
    return this.db.findAll('org_branches', { where: { org_id: orgId } });
  }

  async findOneOrganizationBranchById(branchId, orgId) {
    return this.db.findOne('org_branches', { where: { branch_id: branchId, org_id: orgId } });
  }

  async findBranchIsUsed(orgId, branchId) {
    return await this.prisma.employees.findMany({
      where: {
        org_id: Number(orgId),
        branch_id: Number(branchId)
      }
    })
  }
  async updateOrganizationBranch(branchData, branchId, orgId) {
    try {
      return await this.db.update('org_branches', branchData, {
        where: { branch_id: branchId, org_id: orgId },
      });
    } catch (error) {
      logger.error('Failed to update Organization Branch', {
        error: error.message || error.error,
        branchData,
      });
      throw error;
    }
  }

  async checkOrganizationDuplicateBranch(orgId, branchName, branchId) {
    let where = "";
    if (branchId) {
      where = {
        org_id: orgId,
        branch_id: {
          not: Number(branchId)
        },
        OR: [
          { branch_name: branchName.toUpperCase() },
          { branch_name: branchName.toLowerCase() }
        ]
      }
    } else {
      where = {
        org_id: orgId,
        OR: [
          { branch_name: branchName.toUpperCase() },
          { branch_name: branchName.toLowerCase() }
        ]
      }
    }

    return await prisma.org_branches.findMany({
      where
    });
  }

  async findOrgActByOrgId(orgId) {
    return this.db.findAll('org_acts', { where: { org_id: orgId } });
  }

  async deleteOrgActByOrgId(orgId) {
    return this.db.destroy('org_acts', { where: { org_id: orgId }, force: true });
  }

  async findById(id) {
    return await this.prisma.organizations.findFirst({
      where: {
        org_id: Number(id),
      },
      include: {
        org_acts: {
          select: {
            act_name: true,
            reg_no: true,
            org_act_id: true,
          },
        },
      },
    });
  }
  

  async findOwnershipByOrgId(orgId, queryParams) {
    try {
      return await this.db.findAndCountAll('org_owners', {
        where: {
          org_id: orgId,
          deleted_at: null,
        },
        order: [["owner_id", "desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 10
      });
    } catch (error) {
      logger.error('Failed to create Ownership', { error: error.message || error.error });
      throw error;
    }
  }

  async findOwnershipByOwnerId(ownerId, orgId) {
    try {
      return await this.db.findOne('org_owners', {
        where: {
          owner_id: ownerId,
          org_id: orgId,
          deleted_at: null,
        },
      });
    } catch (error) {
      logger.error('Failed to get Ownership', { error: error.message || error.error });
      throw error;
    }
  }

  async updateOrganizationOwnership(ownerData, ownerId, orgId) {
    try {
      return await this.db.update('org_owners', ownerData, {
        where: { owner_id: ownerId, org_id: orgId },
      });
    } catch (error) {
      logger.error('Failed to update Organization Ownership', {
        error: error.message || error.error,
        ownerData,
      });
      throw error;
    }
  }

  async deleteOwnershipByOrgId(orgId) {
    return this.db.destroy('org_owners', { where: { org_id: orgId } });
  }

  async createOwnership(ownershipData) {
    try {
      return await this.db.create('org_owners', ownershipData);
    } catch (error) {
      logger.error('Failed to create Organization Owner', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async findOrganizationBenefitByOrgId(orgId) {
    try {
      return await this.db.findOne('org_benefit', {
        where: {
          org_id: orgId,
        },
      });
    } catch (error) {
      logger.error('Failed to create Organization benefit', {
        error: error.message || error.error,
      });
      throw error;
    }
  }


  async createOrganizationBenefit(benefitData) {
    try {
      return await this.prisma.org_benefit.create({
        data: benefitData,
      });
    } catch (error) {
      logger.error('Failed to create Organization Benefit', {
        error: error.message || error.error,
        benefitData,
      });
      throw error;
    }
  }


  async updateOrganizationBenefit(benefitData, orgId, benefitId) {
    try {
      return await this.prisma.org_benefit.update({
        where: { org_id: Number(orgId), benefit_id: benefitId },
        data: benefitData,
      });
    } catch (error) {
      console.log(error);

      logger.error('Failed to update Organization Benefit', {
        error: error.message || error.error,
        benefitData,
      });
      throw error;
    }
  }


  async findOrganizationPtax(orgId) {
    return this.db.findOne('org_ptaxs', { where: { org_id: orgId } });
  }

  async createOrganizationPatx(ptaxData) {
    try {
      return await this.db.create('org_ptaxs', ptaxData);
    } catch (error) {
      logger.error('Failed to create Organization Ptax', {
        error: error.message || error.error,
        ptaxData,
      });
      throw error;
    }
  }

  async updateOrganizationPtax(ptaxData, ptaxId, userData) {
    try {
      const ptax = await this.db.update('org_ptaxs', ptaxData, {
        where: { org_ptax_id: ptaxId, org_id: userData?.org_id },
      });
      return ptax;
    } catch (error) {
      logger.error('Failed to update Organization Ptax', {
        error: error.message || error.error,
        ptaxData,
      });
      throw error;
    }
  }

  async createOrganizationBank(bankData) {
    try {
      const bank = await this.db.create('org_banks', bankData);
      return bank;
    } catch (error) {
      logger.error('Failed to create Organization Bank', {
        error: error.message || error.error,
        bankData,
      });
      throw error;
    }
  }

  async findOrganizationBank(orgId, queryParams) {
    return this.db.findAndCountAll('org_banks', {
      where: { org_id: orgId },
      order: [["org_bank_id", "desc"]],
      page: queryParams?.page || 1,
      pageSize: queryParams?.pageSize || 10
    });
  }

  async findOneOrganizationBankById(bankId, orgId) {
    return this.db.findOne('org_banks', { where: { org_bank_id: bankId, org_id: orgId } });
  }

  async updateOrganizationBank(bankData, bankId, orgId) {
    try {
      return await this.db.update('org_banks', bankData, {
        where: { org_bank_id: bankId, org_id: orgId },
      });
    } catch (error) {
      logger.error('Failed to update Organization Bank', {
        error: error.message || error.error,
        bankData,
      });
      throw error;
    }
  }

  async findPrimaryBank(orgId) {
    return this.db.findOne('org_banks', { where: { org_id: orgId, is_primary: true } });
  }

  async findPrimaryBankAndUpdate(orgId) {
    return this.db.update('org_banks', { is_primary: false }, { where: { org_id: orgId, is_primary: true } });
  }

  async checkBankIsPrimary(orgId, bankId) {
    return await prisma.org_banks.findMany({
      where: {
        org_id: orgId,
        is_primary: true,
        org_bank_id: {
          not: Number(bankId)
        }
      }
    });
  }

  async getOrganizationLists(queryParams) {
    try {
      const page = parseInt(queryParams.page) || 1;
      const pageSize = parseInt(queryParams.pageSize) || 10;

      const skip = (page - 1) * pageSize;
      const take = pageSize;

      const organizations = await prisma.organizations.findMany({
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
          indian_states: {
            select: {
              state_name: true,
            },
          },
          _count: {
            select: {
              employees: true, // Replace 'employees' with the correct relation name
            },
          },
        },
        skip,
        take,
      });

      const formattedOrganizations = organizations.map(org => ({
        ...org,
        employeeCount: Number(org._count.employees) - 1,
      }));

      const totalRecords = await prisma.organizations.count();

      return {
        organizations:formattedOrganizations,
        pagination: {
          page,
          pageSize,
          total: totalRecords,
          totalPages: Math.ceil(totalRecords / pageSize),
        },
      };
    } catch (error) {
      logger.error('Failed to get organization lists', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async updateOrganizationsStatus(org_id, status) {
    try {
      const updatedOrganization = await prisma.organizations.update({
        where: {
          org_id: Number(org_id),
        },
        data: {
          status: status,
        },
      });

      return updatedOrganization;
    } catch (error) {
      logger.error('Failed to update Organization status', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async createOrganizationLeavePolicy(leaveData) {
    try {
      return await this.prisma.org_leave_policies.create({ data: leaveData })
    } catch (error) {
      logger.error('Failed to create Organization Leave Policy', {
        error: error.message || error.error,
        leaveData,
      });
      throw error;
    }
  }

  async findDuplicateLeavePolicyByOrgIdAndLeaveType(orgId, leaveTypeId, forEmp) {
    return await this.prisma.org_leave_policies.findMany({
      where: {
        org_id: orgId,
        leave_type_id: leaveTypeId,
        for_emp: forEmp
      }
    });
  }

  async findOrganizationLeavePolicy(orgId, queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const orgLeavePolicy = await this.prisma.org_leave_policies.findMany({
      include: {
        leave_types: true
      },
      where: {
        org_id: orgId,
        OR: [
          { for_emp: null },
          { for_emp: 'full_time' },
        ],
      },
      skip,
      take,
      orderBy: {
        leave_policy_id: 'desc',
      },
    });

    const totalRecords = await this.prisma.org_leave_policies.count({
      where: {
        org_id: orgId,
        for_emp: queryParams?.for_emp
      }
    });

    return {
      orgLeavePolicy,
      pagination: {
        page,
        pageSize,
        total: totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      }
    }
  }

  async findOrganizationLeavePolicyById(orgId, leavePolicyId) {
    return await this.prisma.org_leave_policies.findMany({
      where: {
        org_id: orgId,
        leave_policy_id: leavePolicyId
      }
    });
  }

  async findDuplicateLeavePolicyByOrgIdAndLeaveTypeAndId(orgId, leaveTypeId, leavePolicyId, forEmp) {
    return await this.prisma.org_leave_policies.findMany({
      where: {
        org_id: orgId,
        leave_type_id: leaveTypeId,
        for_emp: forEmp,
        leave_policy_id: {
          not: leavePolicyId, // Represents `!=` in SQL
        },
      },
    })
  }

  async updateOrganizationLeavePolicy(leaveData, leavePolicyId) {
    try {
      return await this.prisma.org_leave_policies.update({
        where: {
          leave_policy_id: leavePolicyId,
        },
        data: leaveData
      })
    } catch (error) {
      logger.error('Failed to update Organization Leave Policy', {
        error: error.message || error.error,
        leaveData,
      });
      throw error;
    }
  }

  async findDuplicateWeeklyHolidayByOrgId(orgId, weeklyOff, weekId) {
    // return this.db.findAll('weekly_holidays', { where: { org_id: orgId } });
    let whereCond = {
      days: weeklyOff?.days,
      org_id: orgId,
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
      employee_id: { not: null }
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

  async createOrganizationWeeklyHoliday(weekoffData) {
    try {
      console.log(weekoffData, "weekoffData=", prisma);
      return await this.db.create("weekly_holidays", weekoffData)
      // return await this.prisma.weekly_holidays.create({ data: weekoffData })
    } catch (error) {
      logger.error('Failed to create Organization weekly holiday', {
        error: error.message || error.error,
        weekoffData,
      });
      throw error;
    }
  }
  async updateOrganizationWeeklyHoliday(weekoffData, weekId) {
    try {
      console.log(weekoffData, "weekoffData1=");
      return await this.db.update("weekly_holidays", weekoffData, {
        where: {
          weekly_holiday_id: weekId,
          org_id: weekoffData?.org_id,
          employee_id: null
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

  async findOrganizationWeeklyHolidayById(orgId, weeklyId) {
    let whereCond = {
      org_id: orgId,
      weekly_holiday_id: weeklyId,
      employee_id: null
    }
    console.log(whereCond, "whereCond=");
    // return
    return await this.prisma.weekly_holidays.findFirst({
      where: whereCond,
    });
  }

  async findOrganizationWeeklyHoliday(orgId) {
    const orgWeeklydata = await this.prisma.weekly_holidays.findMany({
      where: {
        org_id: orgId,
        employee_id: null
      }
    });
    return orgWeeklydata || [];
  }

  async deleteOrganizationWeeklyHolidayById(orgId, weeklyId) {
    let whereCond = {
      org_id: orgId,
      weekly_holiday_id: weeklyId,
      employee_id: null
    }
    console.log(whereCond, "whereCond=");

    return await this.prisma.weekly_holidays.deleteMany({
      where: whereCond,
    });
  }
}

module.exports = OrganizationRepository;
