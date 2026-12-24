const { Model, DataTypes } = require('sequelize');

class PerformanceReview extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  PerformanceReview.init(
    {
      review_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'employees', key: 'employee_id' },
      },
      reviewer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'employees', key: 'employee_id' },
      },
      review_period_start: DataTypes.DATEONLY,
      review_period_end: DataTypes.DATEONLY,
      due_date: DataTypes.DATEONLY,
      status: DataTypes.STRING,
      overall_score: DataTypes.DECIMAL(3, 2),
      comments: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: 'PerformanceReview',
      tableName: 'performance_reviews',
      schema: 'public',
      timestamps: true,
      indexes: [],
    }
  );
  return PerformanceReview;
};
