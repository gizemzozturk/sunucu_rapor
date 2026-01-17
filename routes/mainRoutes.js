const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.getLogin);
router.get('/index.html', pageController.getIndex);
router.get('/fleet.html', pageController.getFleet);
router.get('/routes.html', pageController.getRoutes);
router.get('/electric.html', pageController.getElectric);
router.get('/trips.html', pageController.getTrips);
router.get('/maintenance.html', pageController.getMaintenance);
router.get('/costs.html', pageController.getCosts);
router.get('/transfers.html', pageController.getTransfers);
router.get('/login.html', pageController.getLogin);

module.exports = router;
