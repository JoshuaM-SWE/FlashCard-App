require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const flashCardRouter = require('./Routers/FlashRouters');

const app = express();

// Enable CORS first
app.use(cors());

// Parse JSON
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});

// API routes
app.use('/api/flashcards', flashCardRouter);

// Connect to DB
mongoose.connect(process.env.MONG_URI)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log('Connected to DB on port:', process.env.PORT);
        });
    })
    .catch((err) => {
        console.log(err);
    });
