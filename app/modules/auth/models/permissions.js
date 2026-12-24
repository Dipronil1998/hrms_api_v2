const { Model, DataTypes } = require('sequelize');

class Permission extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Permission.init(
    {
      permission_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the permission',
      },
      permission_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        comment: 'Permission Name',
      },
      permission_group: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'permission group',
      },
      description: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'permision description',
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
      modelName: 'Permission',
      tableName: 'permissions',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return Permission;
};
