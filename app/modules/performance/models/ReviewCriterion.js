const { Model, DataTypes } = require('sequelize');

class ReviewCriterion extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  ReviewCriterion.init(
    {
      criterion_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      review_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'performance_reviews', key: 'review_id' },
      },
      criterion: DataTypes.STRING,
      weight: DataTypes.DECIMAL(3, 2),
      score: DataTypes.DECIMAL(3, 2),
      comments: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: 'ReviewCriterion',
      tableName: 'review_criteria',
      schema: 'public',
      timestamps: true,
      indexes: [],
    }
  );
  return ReviewCriterion;
};
