const { Model, DataTypes } = require('sequelize');

class RolePermission extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  RolePermission.init(
    {
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'roles',
          key: 'role_id',
        },
      },
      permission_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'permissions',
          key: 'permission_id',
        },
      },
    },
    {
      sequelize,
      modelName: 'RolePermission',
      tableName: 'role_permissions',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return RolePermission;
};
