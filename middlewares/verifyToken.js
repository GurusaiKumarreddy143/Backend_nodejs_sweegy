const Vendor = require('../models/Vendor');
const jwt = require('jsonwebtoken');
const dotEnv = require('dotenv')

dotEnv.config();

const secretCode = process.env.wahtIsYourName

const verifyToken = async (req,res,next)=>{
    const token = req.headers.token;

    if(!token){
        return res.status(401).json({message:"access denied , no token provided"})
    }
    try{
        const decoded = jwt.verify(token,secretCode)
        const vendor = await Vendor.findById(decoded.vendorId);
        if(!vendor){
            return res.status(401).json({message:"invalid token"})
        }
        req.vendorId = vendor._id;
        next();
    }catch(error){
        res.status(400).json({message:"invalid token"})
    }
}

module.exports = verifyToken;