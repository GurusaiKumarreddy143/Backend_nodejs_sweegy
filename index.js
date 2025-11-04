const express = require("express"); 
const dotEnv = require('dotenv');
const mongoose = require('mongoose')
const app = express();
const vendorRoutes = require('./routes/vendorRoutes');
const bodyParser = require('body-parser');
const firmRoutes = require('./routes/firmRoutes');
const productRoutes = require('./routes/productRoutes')
const PORT = process.env.PORT || 3000 ; 
const path  = require('path')
dotEnv.config()
app.use(express.json());

app.use('/api/vendor',vendorRoutes)
app.use('/api/firm',firmRoutes)
app.use('/api/product',productRoutes)
app.use('/uploads',express.static('uploads'));


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongoDB connected successfully "))
.catch((error)=>console.log(error))
app.get("/",(req,res)=>{
    res.send("welcome to Sweegy")
})


app.listen(PORT,(req,res)=>{
        console.log(`server started and runnung successfully at ${PORT} `)
})

