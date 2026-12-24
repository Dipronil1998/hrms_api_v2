const { Model, DataTypes } = require('sequelize');

class UserRole extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  UserRole.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'user_id',
        },
      },
      role_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'roles',
          key: 'role_id',
        },
      },
    },
    {
      sequelize,
      modelName: 'UserRole',
      tableName: 'user_roles',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return UserRole;
};
