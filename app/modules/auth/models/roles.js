const { Model, DataTypes } = require('sequelize');

class Role extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Role.init(
    {
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      role_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      is_default: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      org_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      role_for: {
        type: DataTypes.ENUM('admin', 'agent', 'organization_admin'),
        allowNull: false,
      },
      created_by: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Role',
      tableName: 'roles',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return Role;
};
