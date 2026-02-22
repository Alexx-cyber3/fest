const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Event = sequelize.define('Event', {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  venue: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fee: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  category: {
    type: DataTypes.ENUM('Technical', 'Cultural', 'Sports', 'Workshop'),
    defaultValue: 'Technical'
  },
  image: {
    type: DataTypes.STRING,
    defaultValue: 'default-event.jpg'
  }
});

module.exports = Event;
