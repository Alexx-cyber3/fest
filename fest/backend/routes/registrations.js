const express = require('express');
const {
  getRegistrations,
  getRegistration,
  registerForEvent,
  updateRegistration,
  deleteRegistration
} = require('../controllers/registrations');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .get(protect, authorize('admin'), getRegistrations)
  .post(registerForEvent);

router
  .route('/:id')
  .get(protect, authorize('admin'), getRegistration)
  .put(protect, authorize('admin'), updateRegistration)
  .delete(protect, authorize('admin'), deleteRegistration);

module.exports = router;
