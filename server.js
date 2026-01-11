const express = require('express');
const connectDB = require('./src/config/db');
require('dotenv').config();
const PORT = process.env.PORT || 8000;
const app = express();
const cors = require('cors');

const apiRoutes = require('./src/routes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware to handle CORS
const corsOptions = {
    origin : "*"
}
app.use(cors(corsOptions));

app.get('/', (req, res) => {
    return res.send('Hello, World!');
})

app.use('/api/v1',apiRoutes)


app.listen(PORT, () => {
    console.log('Server is running on http://localhost:8000');
});
connectDB();// Connect to MongoDB