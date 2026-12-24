const { validateUpdateDesignation } = require('../../schemas/designation.schema');
const Designation = require('../../entities/designation.entity');

class FindOneDesignationStrategies {
  constructor(designationRepository) {
    this.designationRepository = designationRepository;
  }

  async execute(designationData, designationId, orgId) {
    const validate = validateUpdateDesignation(designationData);
    validate.orgId = orgId

    const designationDatas = new Designation(validate);
    const designation = await this.designationRepository.findOne(designationId, orgId);
    if (!designation) {
      throw new Error('Designation not found');
    }

    const isCheck = await this.designationRepository.checkName(designation.designation_name, designation.org_id, designation.dept_id,designationId);
    if(!isCheck){
      throw new Error('Designation already exists');
    }
    const checkDesignationIsUsed = await this.designationRepository.findDesignationIsUsed(orgId, designationId);
   
    if (Array.isArray(checkDesignationIsUsed) && checkDesignationIsUsed.length > 0) {
      throw new Error("You can't update this Designation because it is already in use somewhere.")
    }

    const updateDesignation = await this.designationRepository.update(
      designationDatas,
      designationId,
      orgId
    );

    return updateDesignation;
  }
}

module.exports = FindOneDesignationStrategies;
