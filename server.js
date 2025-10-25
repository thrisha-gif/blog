require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');


const app = express();
connectDB();


app.use(cors());
app.use(express.json({ limit: '5mb' }));


app.use('/api/auth', require('./routes/auth'));
app.use('/api/blogs', require('./routes/blogs'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));