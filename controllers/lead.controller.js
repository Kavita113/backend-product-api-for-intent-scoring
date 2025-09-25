const multer = require('multer');
const Lead = require('../models/leads.model');
const csv = require('csv-parser');
const fs=require("fs");

const upload = multer({dest:'uploads/'});


const uploadLeads = [
    upload.single("file"),
    async (req,res)=>{
        try{

            let results = [];
            const offerID = req.body.offerID;
            fs.createReadStream(req.file.path)
            .pipe(csv())
            .on("data",(row)=>{
                results.push({...row,offer:offerID})
            }).on("end",async()=>{
                await Lead.insertMany(results);
                res.json({message:"Leads successfully uploaded"})
            })
        }catch(err){
            res.status(500).json({error:err.message})
        }
    }
];

module.exports = {uploadLeads}
