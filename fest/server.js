const { sequelize, connectDB } = require('./backend/config/db');
const User = require('./backend/models/User'); // Ensure models are loaded
const Event = require('./backend/models/Event');
const Registration = require('./backend/models/Registration');

const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/v1/auth', require('./backend/routes/auth'));
app.use('/api/v1/events', require('./backend/routes/events'));
app.use('/api/v1/registrations', require('./backend/routes/registrations'));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
