

const product = require('../models/Product');
const multer = require('multer');
const Firm = require('../models/Firm');

// Vercel's filesystem is read-only/ephemeral, so keep uploads in memory
// and persist them inline as base64 data URIs instead of writing to disk.
const storage = multer.memoryStorage();
const upload = multer({ storage });


const addProduct = async (req,res)=> {

try{
    const {productName,price,category,bestSeller,description,region} = req.body;
    const image = req.file
      ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
      : undefined;

    const firmId = req.params.firmId;
    const firm = await Firm.findById(firmId);

    if(!firm){
        return res.status(404).json({message:"firm not found"})
    }
    const newproduct = new product({
        productName,
        price,
        category,
        bestSeller,
        description,
        image,
        region,
        firm:firm._id
    });
const savesProduct = await newproduct.save()
firm.products.push(savesProduct)
await firm.save()
res.status(200).json(savesProduct)
}catch(error){
    console.error('addProduct error:', error);
    res.status(500).json({message:"internal server error"})

}   
};


const getProduct = async (req,res)=>{
    try{
const products = await product.find({})
res.status(200).json({products})

    }catch(error){
        res.status(404).json(" internal server Error")
    }
}

const getProductByFirmId = async(req,res)=>{
    try{
        const firmId = req.params.firmId;

        const firm = await Firm.findById(firmId)
        //  const productById = Firm.findById(id).populate('firm') // came entire firm details and product details // if you want ypu can use get only what you need in frontend 

        if(!firm){
            res.status(401).json("product id is not valid")
        }
        const restarentname = firm.firmName;
        const products = await product.find({firm:firmId})
        res.status(200).json({restarentname,products})
        

    }catch(error){
        res.status(404).json("internal server error")
    }
}

const deleteProductById = async(req,res)=>{
try{
 const productId = req.params.productId;
 const deletedProduct = await product.findByIdAndDelete(productId)
 if(!deletedProduct){
    return res.status(404).json({error:"no product found"})
 }
  res.status(200).json({ message: 'Product deleted successfully' });
}catch(error){
    console.log(error);
    res.status(500).json({error:"internal server error"})
}
   



}





module.exports = {addProduct:[upload.single('image'),addProduct],getProduct,getProductByFirmId,deleteProductById}




