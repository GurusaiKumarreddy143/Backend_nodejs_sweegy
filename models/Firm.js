const mongoose = require('mongoose');


const firmSchema = new mongoose.Schema({
    firmName:{
        type:String,
        required:true,
        unique:true
    },
    area:{
        type:String,
        required:true
    },
    category:{
        type:[
            {
            type:String,
            enum:['veg','non-veg']
            }
           
        ]
    },
    region:{
        type:[
            {
                type:String,
                enum:['north-indian','south-indian','chinese','bakery']
            }
        ]
    },
    offer:{
        type:String
    },
    image:{
        type:String
    },
    products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"product"
        }
    ],
    vendor:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Vendor"
        }
    ]
})


const firm = mongoose.model('Firm',firmSchema)
module.exports = firm;