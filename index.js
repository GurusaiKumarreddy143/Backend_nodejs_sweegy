require('dotenv').config();

const express = require("express");
const mongoose = require('mongoose')
const app = express();
const cors = require('cors')
const vendorRoutes = require('./routes/vendorRoutes');
const bodyParser = require('body-parser');
const firmRoutes = require('./routes/firmRoutes');
const productRoutes = require('./routes/productRoutes')
const PORT = process.env.PORT || 4000;
const path  = require('path')

if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set. Create a .env file in the project root (see .env.example).');
    process.exit(1);
}
app.use(cors())
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongoDB connected successfully "))
.catch((error)=>console.log(error))

app.use('/api/vendor',vendorRoutes)
app.use('/api/firm',firmRoutes)
app.use('/api/product',productRoutes)
app.use('/uploads',express.static('uploads'));


app.get("/",(req,res)=>{
    res.send("welcome to Sweegy")
})


app.listen(PORT,(req,res)=>{
        console.log(`server started and runnung successfully at ${PORT} `)
})

