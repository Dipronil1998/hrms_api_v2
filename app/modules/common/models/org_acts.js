const { Model, DataTypes } = require('sequelize');

class OrgActs extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  OrgActs.init(
    {
      org_act_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      act_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      reg_no: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'OrgActs',
      tableName: 'org_acts',
      schema: 'public',
      timestamps: true,
    }
  );

  return OrgActs;
};
