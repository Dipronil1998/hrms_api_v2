class DeleteDesignationStrategies {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(orgId, deptId) {
    const deleteDepartments = await this.departmentRepository.delete(orgId, deptId);
    if (!deleteDepartments) {
      throw new Error('Department not found');
    }
    return deleteDepartments;
  }
}

module.exports = DeleteDesignationStrategies;
