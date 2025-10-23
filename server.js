require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();
const port = process.env.PORT || 4000;


app.use(cors());
app.use(express.json());


// Connect to MongoDB
mongoose
.connect(process.env.MONGODB_URI, {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));


// Routes
const notesRoute = require('./routes/notes');
app.use('/api/notes', notesRoute);


app.get('/', (req, res) => res.send('Notes API up'));


app.listen(port, () => console.log(`Server running on port ${port}`));