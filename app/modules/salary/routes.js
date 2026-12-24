const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');


module.exports = (container) => {
    const router = express.Router();
    const salaryController = container.resolve('salaryController');


    router.use(authMiddleware);

    router.post("/", (req, res, next) => salaryController.generateSalary(req, res, next));
    router.get("/", (req, res, next) => salaryController.getGeneratedSalary(req, res, next));
    router.put("/:salaryId", (req, res, next) => salaryController.updateGenerateSalary(req, res, next));
    router.delete("/", (req, res, next) => salaryController.deleteGenerateSalary(req, res, next));
    router.post("/approve", (req, res, next) => salaryController.approveGenerateSalary(req, res, next));

    return router;
}