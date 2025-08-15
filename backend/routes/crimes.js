const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /api/crimes
// Accepts query params: type, startDate, endDate, minLat, maxLat, minLon, maxLon, limit
router.get('/', async (req, res) => {
  try {
    const {
      type,
      startDate,
      endDate,
      minLat,
      maxLat,
      minLon,
      maxLon,
      limit = 1000
    } = req.query;

    const params = [];
    let where = [];

    if (type) {
      where.push('crime_type = ?');
      params.push(type);
    }
    if (startDate) {
      where.push('date_occurred >= ?');
      params.push(startDate);
    }
    if (endDate) {
      where.push('date_occurred <= ?');
      params.push(endDate);
    }
    if (minLat && maxLat) {
      where.push('latitude BETWEEN ? AND ?');
      params.push(minLat, maxLat);
    }
    if (minLon && maxLon) {
      where.push('longitude BETWEEN ? AND ?');
      params.push(minLon, maxLon);
    }

    const whereClause = where.length ? 'WHERE ' + where.join(' AND ') : '';

    const sql = `SELECT id, crime_type, description, date_occurred, latitude, longitude FROM crimes ${whereClause} ORDER BY date_occurred DESC LIMIT ?`;
    params.push(Number(limit));

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/crimes/summary?startDate=...&endDate=...
// returns counts per day (for chart)
router.get('/summary', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const params = [];
    let where = [];

    if (startDate) {
      where.push('date_occurred >= ?');
      params.push(startDate);
    }
    if (endDate) {
      where.push('date_occurred <= ?');
      params.push(endDate);
    }

    const whereClause = where.length ? 'WHERE ' + where.join(' AND ') : '';

    const sql = `SELECT DATE(date_occurred) as day, COUNT(*) as count FROM crimes ${whereClause} GROUP BY day ORDER BY day ASC`;
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;