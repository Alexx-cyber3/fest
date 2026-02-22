const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../database.sqlite'),
  logging: false // set to console.log for debugging
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite Connected Successfully.');
    
    // Sync models
    await sequelize.sync({ alter: true });
    console.log('Database Synced.');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
