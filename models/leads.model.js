const mongoose =  require('mongoose');

const leadSchema = new mongoose.Schema({
    name:String,
    role:String,
    company:String,
    industry:String,
    location:String,
    linkedin_bio:String,
    intent:String,
    score:Number,
    reasoning:String,
    offerID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Offer"
    }

},{ timestamps:true,versionkey:false})

module.exports= mongoose.model("Lead",leadSchema);