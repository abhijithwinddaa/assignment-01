const express = require('express');
const router = express.Router();

const products = [
  { id: 1, name: 'Rice (5kg)', price: 250, icon: '🌾', category: 'grocery' },
  { id: 2, name: 'Wheat Flour (2kg)', price: 80, icon: '🌾', category: 'grocery' },
  { id: 3, name: 'Cooking Oil (1L)', price: 120, icon: '🫒', category: 'grocery' },
  { id: 4, name: 'Milk (1L)', price: 60, icon: '🥛', category: 'dairy' },
  { id: 5, name: 'Eggs (12 pcs)', price: 90, icon: '🥚', category: 'dairy' },
  { id: 6, name: 'Paracetamol', price: 25, icon: '💊', category: 'medicine' },
  { id: 7, name: 'Vegetables Mix', price: 100, icon: '🥬', category: 'grocery' },
  { id: 8, name: 'Soap Bar', price: 35, icon: '🧼', category: 'hygiene' }
];

router.get('/', (req, res) => {
  const { search, category } = req.query;
  let filteredProducts = products;

  if (search) {
    filteredProducts = filteredProducts.filter(product => 
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category) {
    filteredProducts = filteredProducts.filter(product => product.category === category);
  }

  res.json(filteredProducts);
});

module.exports = router;