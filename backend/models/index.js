// models/index.js
const sequelize = require('../config/database');
const User = require('./User');
const Product = require('./Product');
const Bill = require('./Bill');
const BillItem = require('./BillItem');

// Associations
Bill.hasMany(BillItem, { foreignKey: 'billId', as: 'items', onDelete: 'CASCADE' });
BillItem.belongsTo(Bill, { foreignKey: 'billId', as: 'bill' });

Product.hasMany(BillItem, { foreignKey: 'productId', as: 'billItems' });
BillItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

module.exports = { sequelize, User, Product, Bill, BillItem };
