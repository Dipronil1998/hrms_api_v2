const { Model, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

class User extends Model {
  // static associate(models) {}

  // Instance method
  async comparePassword(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
  }
}

module.exports = (sequelize) => {
  User.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the user',
      },
      username: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: 'users_username_key',
        comment: 'Username for login',
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Hashed password',
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: 'users_email_key',
        comment: "User's email address",
      },
      user_type: {
        type: DataTypes.ENUM('admin', 'agent', 'organization_admin', 'employee'),
        allowNull: false,
        comment: 'Type of user',
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (user) => {
          user.password = await bcrypt.hash(user.password, 10);
        },
        beforeUpdate: async (user) => {
          if (user.changed('password')) {
            user.password = await bcrypt.hash(user.password, 10);
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          delete values.password;
          return values;
        },
      },

      classMethods: {
        findByEmail(email) {
          return this.findOne({
            where: { email },
          });
        },
      },

      scopes: {
        withoutPassword: {
          attributes: { exclude: ['password'] },
        },
        byUserType(type) {
          return {
            where: { user_type: type },
          };
        },
      },

      indexes: [
        {
          name: 'users_pkey',
          unique: true,
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'users_username_key',
          unique: true,
          fields: [{ name: 'username' }],
        },
        {
          name: 'users_email_key',
          unique: true,
          fields: [{ name: 'email' }],
        },
        {
          name: 'idx_users_user_type',
          fields: [{ name: 'user_type' }],
        },
      ],
    }
  );

  return User;
};
