const { Model, DataTypes, Op } = require('sequelize');

class AgentInvoices extends Model {
  // static associate(models) {}

  // Instance methods
  isOverdue() {
    return new Date() > this.due_date && this.status !== 'paid';
  }

  // Calculate days until due
  daysUntilDue() {
    const today = new Date();
    const dueDate = new Date(this.due_date);
    const diffTime = dueDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}

module.exports = (sequelize) => {
  AgentInvoices.init(
    {
      invoice_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        comment: 'Unique identifier for the invoice',
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'agents',
          key: 'agent_id',
        },
        comment: 'References the agent for this invoice',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'References the organization for this invoice',
      },
      invoice_number: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
          len: [1, 50],
        },
        comment: 'Unique invoice number',
      },
      invoice_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
        comment: 'Date when the invoice was issued',
      },
      due_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
        comment: 'Due date for the invoice payment',
      },
      total_amount: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          min: 0,
        },
        comment: 'Total amount for the invoice',
      },
      status: {
        type: DataTypes.ENUM('draft', 'sent', 'paid', 'overdue'),
        allowNull: false,
        comment: 'Status of the invoice',
      },
    },
    {
      sequelize,
      modelName: 'AgentInvoices',
      tableName: 'agent_invoices',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeSync: async () => {
          // Drop the enum type before creating a new one
          await sequelize.query('DROP TYPE IF EXISTS enum_agent_invoices_status CASCADE;');
        },
        beforeCreate: async (invoice) => {
          // Automatically set status to 'draft' if not provided
          if (!invoice.status) {
            invoice.status = 'draft';
          }
        },
        beforeUpdate: async (invoice) => {
          // Automatically set status to 'overdue' if past due date and not paid
          if (new Date() > invoice.due_date && invoice.status !== 'paid') {
            invoice.status = 'overdue';
          }
        },
      },

      // Instance methods
      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.isOverdue = this.isOverdue();
          values.daysUntilDue = this.daysUntilDue();
          return values;
        },
      },

      // Class methods
      classMethods: {
        findOverdueInvoices() {
          return this.findAll({
            where: {
              status: 'overdue',
            },
          });
        },
        findInvoicesByAgent(agentId) {
          return this.findAll({
            where: { agent_id: agentId },
          });
        },
      },

      // Scopes
      scopes: {
        paid: {
          where: { status: 'paid' },
        },
        unpaid: {
          where: {
            status: {
              [Op.not]: 'paid',
            },
          },
        },
        withAgent: {
          include: [{ association: 'agent' }],
        },
        withOrganization: {
          include: [{ association: 'organization' }],
        },
      },

      indexes: [
        {
          name: 'agent_invoices_invoice_number_key',
          unique: true,
          fields: ['invoice_number'],
        },
        {
          name: 'agent_invoices_pkey',
          unique: true,
          fields: ['invoice_id'],
        },
        {
          name: 'agent_invoices_agent_id_idx',
          fields: ['agent_id'],
        },
        {
          name: 'agent_invoices_org_id_idx',
          fields: ['org_id'],
        },
        {
          name: 'agent_invoices_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return AgentInvoices;
};
