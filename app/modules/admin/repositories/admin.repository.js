const { when } = require('joi');
const { logger } = require('../../../infrastructure/logging/logger');
const { where } = require('sequelize');

class AdminRepository {
  constructor({ databasePg, prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async createAllowance(allowanceData) {
    try {
      return await this.db.create('allowances', allowanceData);
    } catch (error) {
      logger.error('Failed to create Allowance', {
        error: error.message || error.error,
        allowanceData,
      });
      throw error;
    }
  }
  // async findAllMasterAllowance() {
  //   try {
  //     return await this.db.findAll('allowances', {
  //       where: { org_id: null }
  //     });
  //   } catch (error) {
  //     logger.error('Failed to fetch allowances', { error: error.message });
  //     throw error;
  //   }
  // }

  async findAllMasterAllowance(queryParams) {
    try {
      const page = parseInt(queryParams.page) || 1;
      const pageSize = parseInt(queryParams.pageSize) || 10;
  
      const skip = (page - 1) * pageSize;
      const take = pageSize;
  
      const allowances = await this.prisma.allowances.findMany({
        where: { org_id: null },
        orderBy: {
          allowance_id: 'desc',
        },
        skip,
        take,
      });
  
      const totalRecords = await this.prisma.allowances.count({
        where: { org_id: null },
      });
  
      return {
        allowances,
        pagination: {
          page,
          pageSize,
          total: totalRecords,
          totalPages: Math.ceil(totalRecords / pageSize),
        },
      };
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }

  async findOneMaster(allowanceId) {
    try {
      return await this.db.findOne('allowances', {
        where: { org_id: null, allowance_id: allowanceId }
      });
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }


  async updateAllowance(allowanceData, allowanceId) {
    try {
      return await this.db.update('allowances', allowanceData, {
        where: { allowance_id: allowanceId },
      });
    } catch (error) {
      logger.error('Failed to update allowances', { error: error.message });
      throw error;
    }
  }
  async createHoliday(holidayData) {
    try {
      return await this.db.create('bank_holidays', holidayData);
    } catch (error) {
      logger.error('Failed to create Holiday', { error: error.message });
      throw error;
    }
  }

  // async findAllHoliday(queryParams) {
  //   try {
  //     return await this.db.findAndCountAll('bank_holidays', {
  //       where: { org_id: null },
  //       order: [["holiday_id", "desc"]],
  //     });
  //   } catch (error) {
  //     logger.error('Failed to fetch holidays', { error: error.message });
  //     throw error;
  //   }
  // }


  async findAllHoliday(queryParams) {
    try {
      const page = parseInt(queryParams.page) || 1;
      const pageSize = parseInt(queryParams.pageSize) || 10;
  
      const skip = (page - 1) * pageSize;
      const take = pageSize;
  
      const holidays = await this.prisma.bank_holidays.findMany({
        where: { org_id: null },
        orderBy: {
          holiday_id: 'desc',
        },
        skip,
        take,
      });
  
      const totalRecords = await this.prisma.bank_holidays.count({
        where: { org_id: null },
      });
  
      return {
        holidays,
        pagination: {
          page,
          pageSize,
          total: totalRecords,
          totalPages: Math.ceil(totalRecords / pageSize),
        },
      };
    } catch (error) {
      logger.error('Failed to fetch holidays', { error: error.message });
      throw error;
    }
  }

  async findOneHoliday(holidayId) {
    try {
      return await this.db.findOne('bank_holidays', {
        where: { org_id: null, holiday_id: holidayId }
      });
    } catch (error) {
      logger.error('Failed to fetch holidays', { error: error.message });
      throw error;
    }
  }
  async updateHoliday(holidayData, holidayId) {
    try {
      return await this.db.update('bank_holidays', holidayData, {
        where: { org_id: null, holiday_id: holidayId }
      });
    } catch (error) {
      logger.error('Failed to fetch holidays', { error: error.message });
      throw error;
    }
  }




  async createPtax(ptaxdata) {
    try {
      const ptax = await this.db.create('ptaxs', ptaxdata);
      return ptax;
    } catch (error) {
      logger.error('Failed to create Ptax', { error: error.message || error.error, ptaxdata });
      throw error;
    }
  }

  async findPtax(state_id) {
    let whereCond = {};
    if (state_id) {
      whereCond = { ...whereCond, state_id: Number(state_id) };
    }
    console.log(whereCond, "whereCond....");
    
    return await this.prisma.ptaxs.findMany({
      include: {
        indian_states: true,
      },
      where: whereCond,
      orderBy: {
        ptax_id: 'desc',
      },
    });
  }
  

  async findOnePtaxById(ptaxId) {
    return this.db.findOne('ptaxs', { where: { ptax_id: ptaxId } });
  }

  async updatePtax(ptaxData, ptaxId) {
    try {
      const ptax = await this.db.update('ptaxs', ptaxData, {
        where: { ptax_id: ptaxId },
      });
      return ptax;
    } catch (error) {
      logger.error('Failed to update Ptax', {
        error: error.message || error.error,
        ptaxData,
      });
      throw error;
    }
  }

  async findPtaxByYearAndStateId(year, state_id) {
    return this.db.findOne('ptaxs', { where: { year, state_id } });
  }


  async findLwfByYearAndStateId(state_id, lwfId = null) {
    const whereClause = {
      state_id,
      ...(lwfId && { labour_welfare_fund_id: { not: Number(lwfId) } }),
    };
    return this.prisma.labour_welfare_funds.findFirst({ where: whereClause });
  }

  async findEsiByYearAndStateId(state_id) {
    return this.db.findOne('esi', { where: { state_id } });
  }

  async createLwf(lwfdata) {
    try {
      const lwf = await this.db.create('labour_welfare_funds', lwfdata);
      return lwf;
    } catch (error) {
      logger.error('Failed to create lwf', { error: error.message || error.error, lwfdata });
      throw error;
    }
  }

  async updateLwf(lwfdata, LwfId) {
    try {
      const lwf = await this.db.update('labour_welfare_funds', lwfdata, {
        where: { labour_welfare_fund_id: LwfId },
      });
      return lwf;
    } catch (error) {
      logger.error('Failed to update lwf', {
        error: error.message || error.error,
        lwfdata,
      });
      throw error;
    }
  }

  async getLWF() {
    try {
      const lwf = await this.prisma.labour_welfare_funds.findMany(
        {
          include: {
            indian_states: true,
          },
        }
      );
      return lwf;
    } catch (error) {
      logger.error('Failed to fetch LWF', { error: error.message || error.error });
      throw error;
    }
  }

  async getOneLWF(LwfId) {
    try {
      const lwf = await this.db.findOne('labour_welfare_funds', {
        where: { labour_welfare_fund_id: LwfId },
      });
      return lwf;
    } catch (error) {
      logger.error('Failed to fetch LWF', { error: error.message || error.error });
      throw error;
    }
  }

  async createEsi(esiData) {
    try {
      const lwf = await this.db.create('esi', esiData);
      return lwf;
    } catch (error) {
      logger.error('Failed to create Esi', { error: error.message || error.error, esiData });
      throw error;
    }
  }

  async updateEsi(esiData, esiId) {
    try {
      console.log(esiData, "====", esiId);

      const lwf = await this.db.update('esi', esiData, {
        where: { esi_id: esiId },
      });
      return lwf;
    } catch (error) {
      logger.error('Failed to create Esi', { error: error.message || error.error, esiData });
      throw error;
    }
  }

  async getESI() {
    try {
      const lwf = await this.db.findAll('esi');
      return lwf;
    } catch (error) {
      logger.error('Failed to create Esi', { error: error.message || error.error });
      throw error;
    }
  }
  async getOneESI(esiId) {
    try {
      const esi = await this.db.findOne('esi', {
        where: { esi_id: esiId }
      });
      return esi;
    } catch (error) {
      logger.error('Failed to create Esi', { error: error.message || error.error });
      throw error;
    }
  }
  async findAllowanceBySlug(slug) {
    try {
      return await this.db.findOne('allowances', {
        where: { slug: slug },
      });
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }
}

module.exports = AdminRepository;
