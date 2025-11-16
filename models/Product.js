const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    category:{
        type:[{
            type:String,
            enum:['veg','non-veg']
        }]
    },
    bestSeller:{
        type:Boolean,
        
    },
    description :{
        type:String
    },
    image :{
        type:String
    },
    region:{
        type:[{
            type:String,
            enum:['north-indian','south-indian','chinese','bakery']
        }]
    },

    firm:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Firm"
    },


})

const product = mongoose.model('product',productSchema)
module.exports = product;