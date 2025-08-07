const express = require('express');
const router = express.Router();

const services = [
  { id: 1, name: 'Grocery Delivery', icon: '🛒', description: 'Fresh groceries delivered to your doorstep' },
  { id: 2, name: 'Medicine Supply', icon: '💊', description: 'Essential medicines and healthcare products' },
  { id: 3, name: 'Farm Equipment', icon: '🚜', description: 'Agricultural tools and equipment rental' },
  { id: 4, name: 'Mobile Banking', icon: '💳', description: 'Digital payment and banking services' },
  { id: 5, name: 'Educational Resources', icon: '📚', description: 'Online learning and educational materials' }
];

router.get('/', (req, res) => {
  res.json(services);
});

module.exports = router;