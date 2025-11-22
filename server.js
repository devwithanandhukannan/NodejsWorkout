require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const ProductRoutes = require('./routes/routes')

const app = express();

// Middleware
app.use(express.json());
app.use('/product',ProductRoutes)
// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
