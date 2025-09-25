const express = require('express')
const router =  express.Router();

const offerController = require('../controllers/offer.controller')


router.post('/',offerController.createOffer)


module.exports = router