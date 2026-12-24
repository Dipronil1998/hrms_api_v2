const { Model, DataTypes } = require('sequelize');

class InvoiceItems extends Model {
  // static associate(models) {}

  // Instance method to calculate total price
  calculateTotalPrice() {
    return this.quantity * this.unit_price;
  }
}

module.exports = (sequelize) => {
  InvoiceItems.init(
    {
      item_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      invoice_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'agent_invoices',
          key: 'invoice_id',
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: true,
          min: 1,
        },
      },
      unit_price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      total_price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
    },
    {
      sequelize,
      modelName: 'InvoiceItems',
      tableName: 'invoice_items',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'invoice_items_pkey',
          unique: true,
          fields: ['item_id'],
        },
      ],
      hooks: {
        beforeValidate: (invoiceItem) => {
          invoiceItem.total_price = invoiceItem.calculateTotalPrice();
        },
      },
    }
  );

  return InvoiceItems;
};
