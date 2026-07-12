require('dotenv').config();

const express = require("express");
const mongoose = require('mongoose');
const cors = require('cors');
const vendorRoutes = require('./routes/vendorRoutes');
const firmRoutes = require('./routes/firmRoutes');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

const mongoUri = process.env.MONGO_URI?.trim();

if (!mongoUri) {
  console.error('MONGO_URI is not set. Add it in Render Environment (see .env.example).');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

app.use('/api/vendor', vendorRoutes);
app.use('/api/firm', firmRoutes);
app.use('/api/product', productRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
  res.send('welcome to Sweegy');
});

app.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  }[dbState];

  res.status(dbState === 1 ? 200 : 503).json({
    ok: dbState === 1,
    db: dbStatus,
  });
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
    });
    console.log('mongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`server started and runnung successfully at ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
