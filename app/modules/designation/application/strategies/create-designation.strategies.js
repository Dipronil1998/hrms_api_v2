const DesignationFactory = require('../factories/designation.factory');
const Designation = require('../../entities/designation.entity');
const { validateDesignation } = require('../../schemas/designation.schema');

class CreateDesignationStrategies {
  constructor(designationRepository) {
    this.designationRepository = designationRepository;
  }

  async execute(designationData) {
    const validate = validateDesignation(designationData);
    const designation = new Designation(validate);
    
    const isCheck = await this.designationRepository.checkName(designation.designation_name, designation.org_id, designation.dept_id);
    if(!isCheck){
      throw new Error('Designation already exists');
    }

    const savedDesignation = await this.designationRepository.create(designation);
    const formObject = DesignationFactory.toObject(savedDesignation);

    return formObject;
  }
}

module.exports = CreateDesignationStrategies;
