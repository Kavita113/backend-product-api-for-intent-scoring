const mongoose =  require('mongoose');

const leadSchema = mongoose.model({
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

})
module.exports= mongoose.model("Lead",leadSchema);