const { Model, DataTypes, Sequelize } = require('sequelize');

class Organizations extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Organizations.init(
    {
      org_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      registration_type: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      industry_type: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      landline: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      pan: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      domain_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      tan_no: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      domain_authorization: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      date_of_org: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      payment_type: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      wages_type: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      locality: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      state: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'indian_states',
          key: 'state_id',
        },
      },
      country: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      pincode: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      landmark: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      logo: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      path: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      // created_at: {
      //   type: DataTypes.DATE,
      //   field: 'created_at',
      //   allowNull: false,
      //   // defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'), // Set default value if needed
      // },
      // updated_at: {
      //   type: DataTypes.DATE,
      //   field: 'updated_at',
      //   allowNull: false,
      //   // defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'), // Set default value if needed
      // }
      created_at: {
        type: DataTypes.DATE,
        field: 'created_at',
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'), // Set default value if needed
      },
      updated_at: {
        type: DataTypes.DATE,
        field: 'updated_at',
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'), // Set default value if needed
      },
    },
    {
      // sequelize,
      // modelName: 'Organizations',
      // tableName: 'organizations',
      // schema: 'public',
      // timestamps: false,
      // underscored: true, // Automatically converts camelCase to snake_case
      // // createdAt: 'created_at', // Specify custom createdAt field
      // // updatedAt: 'updated_at', // Specify custom updatedAt field
      sequelize,
      modelName: 'Organizations',
      tableName: 'organizations',
      schema: 'public',
      timestamps: true, // Enable timestamps
      underscored: true, // Automatically converts camelCase to snake_case
      createdAt: 'created_at', // Specify custom createdAt field
      updatedAt: 'updated_at', // Specify custom updatedAt field
    }
  );

  return Organizations;
};
