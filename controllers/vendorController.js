const Vendor = require('../models/Vendor')

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const dotEnv = require('dotenv');


dotEnv.config();

const secretkey = process.env.wahtIsYourName

const venderRegister = async(req,res)=>{
    const {username,email,password}=req.body

    try{
        const vendorEmail = await Vendor.findOne({email})
        if(vendorEmail){
            return res.status(400) .json({message:"email already exists"})
        }
        const hashedpassword = await bcrypt.hash(password,10)

        const newVendor = new Vendor({
            username,
            email,
            password:hashedpassword
        })

        await newVendor.save();
        res.status(201).json({meassge:"vendor registered sucessfully"})
        console.log("registered")

    }catch(error){
        console.error('venderRegister error:', error)
        res.status(500).json({message:"internal server error", error: error.message})
    }

    
}

const venderLogin = async(req,res)=>{
    const {email,password} = req.body;
    
    try{

        const vendor = await Vendor.findOne({email})

        if(!vendor || !( await bcrypt.compare(password,vendor.password))){
            return res.status(400).json({message:"invalid credentials"})
        }
        const token = jwt.sign({vendorId :vendor._id},secretkey,{expiresIn:"1hr"})
        
        res.status(200).json({mesage:"vendor logged in successfully",token})
        console.log("Logined in sucessfully",token,email)

    }catch(error){
      console.error('venderLogin error:', error)
      res.status(500).json({message:"internal server error", error: error.message})   
    }
}



const getVendors = async (req,res)=>{
    try{
        const vendors = await Vendor.find().populate('firm');
        res.status(200).json({vendors});
    }catch(error){
        res.status(500).json({message:"internal server error"});
    }
}


const getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Requested ID:', id); // ✅ debug log
    const vendor = await Vendor.findById(id).populate('firm');
    if (!vendor) {
      console.log('No vendor found for ID:', id);
      return res.status(404).json({ message: 'Vendor not found' });
    }
    const vendorFirmId = vendor.firm.length > 0 ? vendor.firm[0]._id : null;
    res.status(200).json({ vendor ,vendorFirmId});
  } catch (error) {
    console.error('Error in getVendorById:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {venderRegister,venderLogin,getVendors,getVendorById}