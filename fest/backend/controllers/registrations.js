const Registration = require('../models/Registration');
const Event = require('../models/Event');
const QRCode = require('qrcode');

exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.body.eventId);
    if (!event) return res.status(404).json({ success: false, error: 'Event not found' });

    // Generate QR Code
    const qrData = JSON.stringify({ email: req.body.email, event: event.title, regNo: req.body.registerNumber });
    const qrCode = await QRCode.toDataURL(qrData);
    req.body.qrCode = qrCode;

    const registration = await Registration.create(req.body);
    res.status(201).json({ success: true, data: registration });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getRegistrations = async (req, res) => {
  const regs = await Registration.findAll({ include: [{ model: Event, as: 'event' }] });
  res.status(200).json({ success: true, count: regs.length, data: regs });
};

// Add this missing function
exports.getRegistration = async (req, res) => {
  const reg = await Registration.findByPk(req.params.id, { include: [{ model: Event, as: 'event' }] });
  if (!reg) return res.status(404).json({ success: false, error: 'Not found' });
  res.status(200).json({ success: true, data: reg });
};

exports.updateRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) return res.status(404).json({ success: false, error: 'Not found' });
    await registration.update(req.body);
    res.status(200).json({ success: true, data: registration });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) return res.status(404).json({ success: false, error: 'Not found' });
    await registration.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
