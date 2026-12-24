class DeleteDesignationStrategies {
  constructor(designationRepository) {
    this.designationRepository = designationRepository;
  }

  async execute(designationId, orgId) {
    const designation = await this.designationRepository.delete(designationId, orgId)
    if (Array.isArray(designation) && designation.length === 0) {
      throw new Error('Designation not found');
    }

    return designation;
  }
}

module.exports = DeleteDesignationStrategies;
