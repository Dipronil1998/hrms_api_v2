const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const departmentController = container.resolve('departmentController');

  router.post('/', authMiddleware, (req, res, next) => departmentController.createDepartment(req, res, next));
  router.get('/', authMiddleware, (req, res, next) => departmentController.findDepartments(req, res, next));
  router.get('/active', authMiddleware, (req, res, next) => departmentController.getActiveDepartment(req, res, next));
  router.get('/:deptId', authMiddleware, (req, res, next) => departmentController.getDepartments(req, res, next));
  router.delete('/:deptId', (req, res, next) =>
    departmentController.deleteDepartments(req, res, next)
  );
  router.put('/:deptId', authMiddleware, (req, res, next) =>
    departmentController.updateDepartments(req, res, next)
  );

  return router;
};
