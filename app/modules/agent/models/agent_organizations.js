const { DataTypes, Model } = require('sequelize');

class AgentOrganizations extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  AgentOrganizations.init(
    {
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'agents',
          key: 'agent_id',
        },
        comment: 'References the agent in this association',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'References the organization in this association',
      },
    },
    {
      sequelize,
      modelName: 'AgentOrganizations',
      tableName: 'agent_organizations',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        // Add hooks if needed
      },

      instanceMethods: {
        // Add instance methods if needed
      },

      classMethods: {
        // Add class methods if needed
      },

      scopes: {
        // Add scopes if needed
      },

      indexes: [
        {
          name: 'agent_organizations_pkey',
          unique: true,
          fields: [{ name: 'agent_id' }, { name: 'org_id' }],
        },
      ],
    }
  );

  return AgentOrganizations;
};
