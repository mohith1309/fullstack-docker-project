const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull:false },
  email: { type: DataTypes.STRING, allowNull:false, unique:true },
  passwordHash: { type: DataTypes.STRING, allowNull:false }
}, { timestamps: true });

const Item = sequelize.define('Item', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull:false },
  description: { type: DataTypes.TEXT },
  ownerId: { type: DataTypes.INTEGER }
}, { timestamps: true });

User.hasMany(Item, { foreignKey: 'ownerId' });
Item.belongsTo(User, { foreignKey: 'ownerId' });

module.exports = { sequelize: require('../config/db').sequelize, User, Item };
