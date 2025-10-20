const { sequelize, testConnection } = require('../config/database');
const User = require('./User');
const Product = require('./Product');
const Cart = require('./Cart');

// Define associations
User.hasMany(Cart, { foreignKey: 'userId', as: 'cartItems' });
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Cart.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Sync database
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // Use alter in development, force in production if needed
    console.log('Database synchronized successfully.');
  } catch (error) {
    console.error('Error synchronizing database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Product,
  Cart,
  syncDatabase,
  testConnection
};
