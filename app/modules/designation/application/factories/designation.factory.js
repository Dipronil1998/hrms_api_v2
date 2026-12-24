const Designation = require('../../entities/designation.entity');

class DesignationFactory {
  static fromObject(obj) {
    return new Designation(obj);
  }

  static toObject(designation) {
    return {
      designationId: designation?.designation_id,
      dept_id: designation?.dept_id,
      designationName: designation?.designation_name,
      orgId: designation?.org_id,
      status: designation?.status,
      created_at: designation?.created_at.toISOString(),
      updated_at: designation?.updated_at.toISOString(),
    };
  }

  static toArrayObject(designations) {
    const { data, pagination } = designations;

    const designationArray = data.map((designation) => ({
      designationId: designation.designation_id,
      orgId: designation.org_id,
      dept_id: designation?.dept_id,
      designationName: designation.designation_name.toString(),
      status: designation.status,
      created_at: designation.created_at.toISOString(),
      updated_at: designation.updated_at.toISOString(),
    }));

    return {
      designations: designationArray,
      total: pagination,
    };
  }
}

module.exports = DesignationFactory;
