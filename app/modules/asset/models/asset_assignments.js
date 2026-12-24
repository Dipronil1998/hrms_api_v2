const { Model, DataTypes } = require('sequelize');

class AssetAssignment extends Model {
  // static associate(models) {}

  // Instance methods
  isCurrentlyAssigned() {
    return !this.return_date;
  }

  getDurationInDays() {
    const endDate = this.return_date || new Date();
    const startDate = new Date(this.assigned_date);
    return Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));
  }
}

module.exports = (sequelize) => {
  AssetAssignment.init(
    {
      assignment_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the asset assignment',
      },
      asset_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'assets',
          key: 'asset_id',
        },
        comment: 'References the assigned asset',
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
        comment: 'References the employee to whom the asset is assigned',
      },
      assigned_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        comment: 'Date when the asset was assigned',
      },
      return_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: 'Date when the asset was returned (if applicable)',
      },
    },
    {
      sequelize,
      modelName: 'AssetAssignment',
      tableName: 'asset_assignments',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (assignment) => {
          if (!assignment.assigned_date) {
            assignment.assigned_date = new Date();
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.isCurrentlyAssigned = this.isCurrentlyAssigned();
          values.durationInDays = this.getDurationInDays();
          return values;
        },
      },

      classMethods: {
        findCurrentAssignments() {
          return this.findAll({
            where: {
              return_date: null,
            },
          });
        },
      },

      scopes: {
        currentAssignments: {
          where: {
            return_date: null,
          },
        },
        withAsset: {
          include: [{ association: 'asset' }],
        },
        withEmployee: {
          include: [{ association: 'employee' }],
        },
      },

      indexes: [
        {
          name: 'asset_assignments_pkey',
          unique: true,
          fields: [{ name: 'assignment_id' }],
        },
        {
          name: 'asset_assignments_asset_id_idx',
          fields: [{ name: 'asset_id' }],
        },
        {
          name: 'asset_assignments_employee_id_idx',
          fields: [{ name: 'employee_id' }],
        },
        {
          name: 'asset_assignments_assigned_date_idx',
          fields: [{ name: 'assigned_date' }],
        },
      ],
    }
  );

  return AssetAssignment;
};
