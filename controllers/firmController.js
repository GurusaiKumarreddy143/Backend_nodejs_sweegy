const Firm = require('../models/Firm')
const Vendor = require('../models/Vendor')
const multer = require('multer');

// Vercel's filesystem is read-only/ephemeral, so keep uploads in memory
// and persist them inline as base64 data URIs instead of writing to disk.
const storage = multer.memoryStorage();
const upload = multer({ storage });

const addFirm = async(req,res)=>{
  try{
      const {firmName,area,category,region,offer} = req.body;   
     const image = req.file
       ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
       : undefined;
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


const getAllFirms = async (req, res) => {
  try {
    const firms = await Firm.find({});
    return res.status(200).json({ firms });
  } catch (error) {
    console.error('getAllFirms error:', error);
    res.status(500).json({ message: "internal server error" });
  }
};

const getFirmById = async (req, res) => {
  try {
    const { firmId } = req.params;
    const firm = await Firm.findById(firmId).populate('products');
    if (!firm) {
      return res.status(404).json({ message: "firm not found" });
    }
    return res.status(200).json({ firm });
  } catch (error) {
    console.error('getFirmById error:', error);
    res.status(500).json({ message: "internal server error" });
  }
};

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

module.exports = {
  addFirm: [upload.single("image"), addFirm],
  getAllFirms,
  getFirmById,
  deleteFirmById,
};