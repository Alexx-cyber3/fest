const { sequelize } = require('./config/db');
const User = require('./models/User');
const Event = require('./models/Event');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const seedData = async () => {
  try {
    await sequelize.sync({ force: true }); // Resets database

    await User.create({
      name: 'Admin User',
      email: 'admin@technova.edu',
      password: 'password123',
      role: 'admin'
    });

    await Event.bulkCreate([
      {
        title: 'Hackathon 2026',
        description: '24-hour coding marathon.',
        date: new Date('2026-03-15T09:00:00.000Z'),
        venue: 'Main Auditorium',
        fee: 150,
        category: 'Technical'
      },
      {
        title: 'RoboWars',
        description: 'Battle of the bots.',
        date: new Date('2026-03-16T10:00:00.000Z'),
        venue: 'Open Ground',
        fee: 200,
        category: 'Technical'
      }
    ]);

    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  seedData();
}
