const express = require('express');
const mongoose = require('mongoose');

const db_config = require('./configs/db.config')

const app = express();

//connecting with mongodb
mongoose.connect(db_config.DB_URL);
const db = mongoose.connection;

db.on('error',()=>{
    console.error("Error while connecting to database ")
})
db.once('open',()=>{
    console.log("Connection to database successful")
})


app.use(express.json())
//using router with base path
const offerRoutes = require('./routes/offer.routes')
app.use('/offer',offerRoutes);

const leadsRoutes = require('./routes/leads.routes')
app.use('/leads',leadsRoutes)


app.get('/',(req,res)=>{
    res.send('Hello');
})

//starting the server
app.listen(5000,()=>{
    console.log('Server running on port 5000');
})