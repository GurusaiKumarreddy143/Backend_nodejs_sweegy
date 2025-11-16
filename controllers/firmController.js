const Firm = require('../models/Firm')
const Vendor = require('../models/Vendor')
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // e.g. 1698671001234-12345.png
  }
});

const upload = multer({ storage });

const addFirm = async(req,res)=>{
  try{
      const {firmName,area,category,region,offer} = req.body;   
     const image = req.file ? req.file.filename : undefined;
    const vendor = await Vendor.findById(req.vendorId);
    if(!vendor){
        return res.status(404).json({message:"vendor not found"})
    }
   if(vendor.firm.length > 0){
    return res.status(404).json({message :"firm already exits"})
   }
    const firm = new Firm({
        firmName,
        area,
        category,
        region,
        offer,
        image,
        vendor:vendor._id
    })

  const savedFirm =  await firm.save();
  const firmId = savedFirm._id;
  const firmNamenew = savedFirm.firmName

  // push the firm id to vendor.firm array
  vendor.firm.push(savedFirm._id);
  await vendor.save();

  // return success response
  return res.status(201).json({ message: 'firm created successfully', firmId,firmNamenew});

  }catch(error){
    console.error('addFirm error:', error);
    res.status(500).json({message:"internal server error"})
  }

}


const deleteFirmById = async (req,res)=>{
  try{
  const firmId = req.params.firmId;
  const deleteFirm = await Firm.findByIdAndDelete(firmId)
  if(!deleteFirm){
    res.send(404).json({error:"firm is not found"})
  }

  }
  catch(error){
    res.send(500).json({error:"interanl server error"})
  }
       

}

module.exports = {addFirm:[upload.single("image"),addFirm]};