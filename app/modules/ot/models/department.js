const { Model, DataTypes } = require('sequelize');

class Department extends Model {}

module.exports = (sequelize) => {
  Department.init(
    {
      dept_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the department',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'Identifier for the associated organization',
      },
      dept_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: 'departments_dept_name_key',
        comment: 'Name of the department',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the department was created',
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the department was last updated',
      },
    },
    {
      sequelize,
      modelName: 'Department',
      tableName: 'departments',
      schema: 'public',
      timestamps: true,
      underscored: true,

      // Hooks
      hooks: {
        beforeCreate: async () => {},
        beforeUpdate: async () => {
          // if (department.changed('dept_name')) {
          // }
        },
      },

      // Instance method: exclude certain fields in toJSON
      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          return values;
        },
      },

      // Class methods
      classMethods: {
        findByName(name) {
          return this.findOne({
            where: { dept_name: name },
          });
        },
      },
    }
  );

  return Department;
};
