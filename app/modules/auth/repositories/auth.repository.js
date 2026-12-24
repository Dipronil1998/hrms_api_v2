const { logger } = require('../../../infrastructure/logging/logger');

class AuthRepository {
  constructor({ databasePg, prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async create(userdata) {
    try {
      const user = await this.db.create('users', userdata);
      user.userType = user.user_type;
      return user;
    } catch (error) {
      logger.error('Failed to create User', { error: error.message || error.error, userdata });
      throw error;
    }
  }

  async findRole(role) {
    return this.db.findOne('roles', { where: role });
  }

  async createUserRole(userRole) {
    try {
      const role = await this.db.create('user_roles', userRole);
      return role;
    } catch (error) {
      logger.error('Failed to create User Role', { error: error.message || error.error, userRole });
      throw error;
    }
  }

  async createEmployee(epmData) {
    try {
      const role = await this.db.create('employees', epmData);
      return role;
    } catch (error) {
      logger.error('Failed to create Employee', { error: error.message || error.error, epmData });
      throw error;
    }
  }

  async createEmployeeAdmin(empData) {
    try {
      const employee = await this.prisma.employees.create({
        data: empData,
      });
      return employee;
    } catch (error) {
      logger.error('Failed to create Employee', {
        error: error.message || error.error,
        empData
      });
      throw error;
    }
  }

  async findById(id) {
    return this.db.findOne('users', { where: { user_id: id } });
  }

  // eslint-disable-next-line no-empty-function
  async findAll() { }

  async findByEmail(email) {
    return await this.db.findOne('users', { where: { email } });
  }

  async findUserProfile(userData) {
    try {
      return await this.prisma.employees.findMany({
        where: { user_id: userData.user_id, org_id: userData?.org_id },
        select: {
          first_name: true,
          last_name: true,
          email: true,
          users: {
            select: {
              user_type: true
            }
          }
        }
      });
    } catch (error) {
      throw error;
    }
  }

  async createUserEmployee(data) {
    try {
      if (data.password && typeof data.password === 'object' && data.password.value) {
        data.password = data.password.value;
      }
      console.log(data, "data=");

      return await this.prisma.users.create({
        data: {
          ...data,
        },
      });
    } catch (error) {
      console.log(error);

      logger.error('Failed to create Employee user', {
        error: error.message || error.error,
      });
      throw error;
    }
  }
}

module.exports = AuthRepository;
