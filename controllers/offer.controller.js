const Offer = require('../models/offer.model');

//function to create offer and save it in db
const createOffer = async(req,res)=>{
    try{
        const {name,value_props,ideal_use_cases} = req.body;
        if(!name){
            return res.status(400).send({message:"offer name is required"})
        }

        const newOffer = new Offer({
            name,
            value_props:value_props || [],
            ideal_use_cases:ideal_use_cases || []
        })

        const savedOffer = await newOffer.save();

        console.log("Offer created successfully")
        res.status(201).json(savedOffer);

    }catch(err){
        res.status(500).json({error:err.message})
    }

}
module.exports = {createOffer}