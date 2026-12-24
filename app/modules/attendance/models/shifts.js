const { Model, DataTypes } = require('sequelize');

class Shift extends Model {
  // static associate(models) {}

  // Instance method
  getDuration() {
    const start = new Date(`1970-01-01T${this.start_time}`);
    const end = new Date(`1970-01-01T${this.end_time}`);
    let diff = end - start;
    if (diff < 0) diff += 24 * 60 * 60 * 1000; // Handle overnight shifts
    return diff / (1000 * 60 * 60); // Return duration in hours
  }
}

module.exports = (sequelize) => {
  Shift.init(
    {
      shift_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the shift',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'References the organization this shift belongs to',
      },
      shift_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Name of the shift',
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
        comment: 'Start time of the shift',
      },
      end_time: {
        type: DataTypes.TIME,
        allowNull: false,
        comment: 'End time of the shift',
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Description of the shift',
      },
    },
    {
      sequelize,
      modelName: 'Shift',
      tableName: 'shifts',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeValidate: (shift) => {
          if (shift.start_time >= shift.end_time) {
            throw new Error('End time must be after start time');
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.duration = this.getDuration();
          return values;
        },
      },

      classMethods: {
        findByOrganization(orgId) {
          return this.findAll({
            where: { org_id: orgId },
          });
        },
      },

      scopes: {
        withOrganization: {
          include: [{ association: 'organization' }],
        },
      },

      indexes: [
        {
          name: 'shifts_pkey',
          unique: true,
          fields: [{ name: 'shift_id' }],
        },
        {
          name: 'shifts_org_id_idx',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'shifts_name_idx',
          fields: [{ name: 'shift_name' }],
        },
      ],
    }
  );

  return Shift;
};
