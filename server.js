
const express = require('express');
const cors = require('cors');
const { handleBFHL } = require('./controllers/bfhlController');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({
        is_success: true,
        official_email: process.env.CHITKARA_EMAIL
    });
});


app.post('/bfhl', handleBFHL);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
