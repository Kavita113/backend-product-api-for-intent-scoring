const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        trim:true
    },
    value_props:{
        type:[String],
        require:true
    },
    ideal_use_cases:{
        type:[String],
        require:true
    }
    
},{timestamps:true,versionKey:false})
module.exports= mongoose.model('Offer',offerSchema);