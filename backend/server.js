// backend/server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const app = express();
app.use(cors());
app.use(express.json());

const csvPath = path.join(__dirname, '../dataset/crimes.csv');

// API to get all crimes
app.get('/api/crimes', (req, res) => {
    const results = [];
    fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (data) => results.push({
            crime_type: data.crime_type,
            description: data.description,
            date_occurred: data.date_occurred,
            latitude: parseFloat(data.latitude),
            longitude: parseFloat(data.longitude)
        }))
        .on('end', () => {
            res.json(results);
        });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
