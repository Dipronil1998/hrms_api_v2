const { Model, DataTypes } = require('sequelize');

class AgentBranding extends Model {
  static associate(models) {
    // Define associations
    AgentBranding.belongsTo(models.Agent, {
      foreignKey: 'agent_id',
      as: 'agent',
    });
  }
}

module.exports = (sequelize) => {
  AgentBranding.init(
    {
      branding_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        comment: 'Unique identifier for the branding',
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'agents',
          key: 'agent_id',
        },
        comment: 'References the agent for this branding',
      },
      company_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
        comment: 'Company name for branding',
      },
      logo_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
          isUrl: true,
        },
        comment: 'URL for the branding logo',
      },
      primary_color: {
        type: DataTypes.STRING(7),
        allowNull: true,
        validate: {
          is: /^#[0-9A-Fa-f]{6}$/,
        },
        comment: 'Primary color in HEX format',
      },
      secondary_color: {
        type: DataTypes.STRING(7),
        allowNull: true,
        validate: {
          is: /^#[0-9A-Fa-f]{6}$/,
        },
        comment: 'Secondary color in HEX format',
      },
    },
    {
      sequelize,
      modelName: 'AgentBranding',
      tableName: 'agent_branding',
      schema: 'public',
      timestamps: true,
      underscored: true,

      // Add hooks if needed
      hooks: {
        // Example hook:
        // beforeCreate: async (agentBranding) => {
        //   // Perform actions before creating a new record
        // },
      },

      // Add instance methods if needed
      instanceMethods: {
        // Example instance method:
        // getFullBranding() {
        //   return `${this.company_name} - ${this.primary_color}`;
        // }
      },

      // Add class methods if needed
      classMethods: {
        // Example class method:
        // findByCompanyName(name) {
        //   return this.findOne({ where: { company_name: name } });
        // }
      },

      // Add scopes if needed
      scopes: {
        // Example scope:
        // withAgent: {
        //   include: [{ association: 'agent' }]
        // }
      },

      indexes: [
        {
          name: 'agent_branding_pkey',
          unique: true,
          fields: ['branding_id'],
        },
        // Add more indexes if needed
      ],
    }
  );

  return AgentBranding;
};
