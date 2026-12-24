const { Model, DataTypes, Sequelize } = require('sequelize');

class AuditLog extends Model {
  static associate(models) {
    AuditLog.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
    });
  }

  // Instance method
  getChangesSummary() {
    const changes = [];
    if (this.old_data && this.new_data) {
      Object.entries(this.new_data).forEach(([key, newValue]) => {
        const oldValue = this.old_data[key];
        if (oldValue !== newValue) {
          changes.push(`${key}: ${oldValue} -> ${newValue}`);
        }
      });
    }
    return changes.join(', ');
  }
}

module.exports = (sequelize) => {
  AuditLog.init(
    {
      log_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the audit log entry',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
        comment: 'ID of the user who performed the action',
      },
      table_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Name of the table affected by the action',
      },
      record_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID of the record affected by the action',
      },
      action: {
        type: DataTypes.ENUM('INSERT', 'UPDATE', 'DELETE'),
        allowNull: false,
        comment: 'Type of action performed',
      },
      old_data: {
        type: DataTypes.JSONB,
        allowNull: true,
        comment: 'Previous state of the record (for UPDATE and DELETE)',
      },
      new_data: {
        type: DataTypes.JSONB,
        allowNull: true,
        comment: 'New state of the record (for INSERT and UPDATE)',
      },
      ip_address: {
        type: DataTypes.INET,
        allowNull: true,
        comment: 'IP address of the user who performed the action',
      },
      user_agent: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'User agent of the browser used to perform the action',
      },
      timestamp: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        comment: 'Timestamp of when the action occurred',
      },
    },
    {
      sequelize,
      modelName: 'AuditLog',
      tableName: 'audit_logs',
      schema: 'public',
      timestamps: false,

      hooks: {
        beforeCreate: (log) => {
          if (!log.timestamp) {
            log.timestamp = new Date();
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.changesSummary = this.getChangesSummary();
          return values;
        },
      },

      classMethods: {
        findByUser(userId) {
          return this.findAll({
            where: { user_id: userId },
          });
        },
      },

      scopes: {
        recent: {
          order: [['timestamp', 'DESC']],
          limit: 100,
        },
        withUser: {
          include: [{ association: 'user' }],
        },
      },

      indexes: [
        {
          name: 'audit_logs_pkey',
          unique: true,
          fields: [{ name: 'log_id' }],
        },
        {
          name: 'idx_audit_logs_new_data',
          fields: [{ name: 'new_data' }],
        },
        {
          name: 'idx_audit_logs_user_id',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'idx_audit_logs_table_name',
          fields: [{ name: 'table_name' }],
        },
        {
          name: 'idx_audit_logs_timestamp',
          fields: [{ name: 'timestamp' }],
        },
      ],
    }
  );

  return AuditLog;
};
