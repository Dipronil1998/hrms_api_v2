const { Model, DataTypes } = require('sequelize');

class Agent extends Model {
  // static associate(models) {}

  // Instance methods
  getFullDetails() {
    return `${this.company_name} (Markup: ${this.markup_percentage}%)`;
  }
}

module.exports = (sequelize) => {
  Agent.init(
    {
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the agent',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
        comment: 'References the user associated with this agent',
      },
      company_name: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: "Name of the agent's company",
      },
      markup_percentage: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        comment: 'Markup percentage for the agent',
      },
    },
    {
      sequelize,
      modelName: 'Agent',
      tableName: 'agents',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        // Add hooks if needed
        beforeCreate: async (agent) => {
          // Example: Set default markup percentage if not provided
          if (!agent.markup_percentage) {
            agent.markup_percentage = 10.0;
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.fullDetails = this.getFullDetails();
          return values;
        },
      },

      classMethods: {
        // Add class methods if needed
        findByCompanyName(name) {
          return this.findOne({ where: { company_name: name } });
        },
      },

      scopes: {
        // Add scopes if needed
        withUser: {
          include: [{ association: 'user' }],
        },
        withOrganizations: {
          include: [{ association: 'organizations' }],
        },
      },

      indexes: [
        {
          name: 'agents_pkey',
          unique: true,
          fields: [{ name: 'agent_id' }],
        },
        {
          name: 'agents_user_id_idx',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'agents_company_name_idx',
          fields: [{ name: 'company_name' }],
        },
      ],
    }
  );

  return Agent;
};
