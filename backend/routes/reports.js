// routes/reports.js
const express = require('express');
const router = express.Router();
const { getDashboard, getSalesReport, getTopProducts } = require('../controllers/reportsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/dashboard', getDashboard);
router.get('/sales', getSalesReport);
router.get('/top-products', getTopProducts);

module.exports = router;
