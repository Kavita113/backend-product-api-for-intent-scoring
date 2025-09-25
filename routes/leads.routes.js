const express  =  require('express');

const leadsController =  require('../controllers/lead.controller');


const router =  express.Router();

router.post("/upload",leadsController.uploadLeads);

module.exports = router;
