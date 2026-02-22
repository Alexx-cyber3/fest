const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Event = require('./Event');

const Registration = sequelize.define('Registration', {
  fullName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  registerNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending'
  },
  qrCode: {
    type: DataTypes.TEXT
  }
});

Registration.belongsTo(Event, { foreignKey: 'eventId', as: 'event' });
Event.hasMany(Registration, { foreignKey: 'eventId' });

module.exports = Registration;
