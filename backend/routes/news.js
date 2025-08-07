const express = require('express');
const router = express.Router();

const news = [
  {
    id: 1,
    title: 'New Agricultural Subsidies Announced for Rural Farmers',
    summary: 'Government announces increased subsidies for small-scale farmers to boost rural economy',
    date: '2025-01-05'
  },
  {
    id: 2,
    title: 'Mobile Health Clinics Expanding to Remote Villages',
    summary: 'Healthcare accessibility improves with new mobile clinic initiative reaching 50+ villages',
    date: '2025-01-03'
  },
  {
    id: 3,
    title: 'Digital Literacy Program Launches in Rural Schools',
    summary: 'New program aims to bridge digital divide by providing computer education in rural areas',
    date: '2025-01-01'
  }
];

router.get('/', (req, res) => {
  res.json(news);
});

module.exports = router;