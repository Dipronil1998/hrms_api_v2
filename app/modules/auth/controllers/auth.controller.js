const { OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class AuthController {
  constructor({ authService }) {
    this.authService = authService;
  }

  async signUp(req, res, next) {
    try {
      const User = await this.authService.createUser(req.body);
      return successResponse(res, 201, User);
    } catch (error) {
      next(error);
    }
  }

  async getUserByID(req, res, next) {
    try {
      const User = await this.authService.getUser(req.params.id);
      return successResponse(res, OK, User);
    } catch (error) {
      next(error);
    }
  }

  async signIn(req, res, next) {
    try {
      const User = await this.authService.getUserByEmail(req.body);
      return successResponse(res, OK, User);
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const User = await this.authService.getProfile(req.user);
      return successResponse(res, OK, User);
    } catch (error) {
      next(error);
    }
  }

  // Add other controller methods as needed
}

module.exports = AuthController;
