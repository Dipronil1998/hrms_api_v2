const { Model, DataTypes } = require('sequelize');

class EpfMaster extends Model {}

module.exports = (sequelize) => {
  EpfMaster.init(
    {
      epf_master_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      epf_master_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      epf_master_status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'EpfMaster',
      tableName: 'epf_masters',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return EpfMaster;
};
