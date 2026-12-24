const { when } = require('joi');
const { logger } = require('../../../infrastructure/logging/logger');
const { where } = require('sequelize');

class LeaveTypeRepository {
  constructor({ databasePg, prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async create(leaveTypeData) {
    try {
      return await this.prisma.leave_types.create({
        data: leaveTypeData,
      });
    } catch (error) {
      logger.error('Failed to create Leave type', {
        error: error.message || error.error,
        leaveTypeData,
      });
      throw error;
    }
  }

  async findOneLeaveTypeById(leaveTypeId) {
    return this.prisma.leave_types.findMany({
      where: { leave_type_id : Number(leaveTypeId)}
    })
  }

  async findAllLeaveType(queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const pageSize = parseInt(queryParams.pageSize) || 10;

    const skip = (page - 1) * pageSize;
    const take = pageSize;
    
    const leaveType = await this.prisma.leave_types.findMany({
      skip,
      take,
      orderBy: {
        leave_type_id: 'desc',
      },
    });

    const totalRecords = await this.prisma.leave_types.count();

    return {
      leaveType,
      pagination: {
        page,
        pageSize,
        total: totalRecords,
        totalPages: Math.ceil(totalRecords / pageSize)
      }
    }    
  }

  async update(leaveTypeData, leaveTypeId) {
    try {
      const leaveType = await this.prisma.leave_types.update({
        where: { leave_type_id: Number(leaveTypeId) },
        data: leaveTypeData
      });
      return leaveType
    } catch (error) {
      logger.error('Failed to update Leave type', {
        error: error.message || error.error,
        leaveTypeData,
      });
      throw error;
    }
  }

  async findDuplicateLeaveType(leaveTypeName) {
    return await this.prisma.leave_types.findMany({
      where: {
        leave_type_name: {
          equals: leaveTypeName,
          mode: 'insensitive',
        }
      }
    })
  }

  async findLeaveTypes() {
    return await this.prisma.leave_types.findMany({
      orderBy: {
        leave_type_id: 'desc',
      },
    });
  }
}

module.exports = LeaveTypeRepository;
