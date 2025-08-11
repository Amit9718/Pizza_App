const express = require('express');
const { Pizza, PizzaBase, Sauce, Cheese, Topping } = require('../models/Pizza');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all pizzas (public)
router.get('/', async (req, res) => {
  try {
    const pizzas = await Pizza.find({ isActive: true });
    res.json(pizzas);
  } catch (error) {
    console.error('Get pizzas error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pizza bases
router.get('/bases', async (req, res) => {
  try {
    const bases = await PizzaBase.find({ isActive: true });
    res.json(bases);
  } catch (error) {
    console.error('Get pizza bases error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get sauces
router.get('/sauces', async (req, res) => {
  try {
    const sauces = await Sauce.find({ isActive: true });
    res.json(sauces);
  } catch (error) {
    console.error('Get sauces error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get cheeses
router.get('/cheeses', async (req, res) => {
  try {
    const cheeses = await Cheese.find({ isActive: true });
    res.json(cheeses);
  } catch (error) {
    console.error('Get cheeses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get toppings
router.get('/toppings', async (req, res) => {
  try {
    const toppings = await Topping.find({ isActive: true });
    res.json(toppings);
  } catch (error) {
    console.error('Get toppings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin routes for managing pizza components
// Add pizza base
router.post('/bases', adminAuth, async (req, res) => {
  try {
    const pizzaBase = new PizzaBase(req.body);
    await pizzaBase.save();
    res.status(201).json(pizzaBase);
  } catch (error) {
    console.error('Add pizza base error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add sauce
router.post('/sauces', adminAuth, async (req, res) => {
  try {
    const sauce = new Sauce(req.body);
    await sauce.save();
    res.status(201).json(sauce);
  } catch (error) {
    console.error('Add sauce error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add cheese
router.post('/cheeses', adminAuth, async (req, res) => {
  try {
    const cheese = new Cheese(req.body);
    await cheese.save();
    res.status(201).json(cheese);
  } catch (error) {
    console.error('Add cheese error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add topping
router.post('/toppings', adminAuth, async (req, res) => {
  try {
    const topping = new Topping(req.body);
    await topping.save();
    res.status(201).json(topping);
  } catch (error) {
    console.error('Add topping error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pizza base
router.put('/bases/:id', adminAuth, async (req, res) => {
  try {
    const pizzaBase = await PizzaBase.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pizzaBase) {
      return res.status(404).json({ message: 'Pizza base not found' });
    }
    res.json(pizzaBase);
  } catch (error) {
    console.error('Update pizza base error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Similar update routes for sauce, cheese, and toppings
router.put('/sauces/:id', adminAuth, async (req, res) => {
  try {
    const sauce = await Sauce.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sauce) {
      return res.status(404).json({ message: 'Sauce not found' });
    }
    res.json(sauce);
  } catch (error) {
    console.error('Update sauce error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/cheeses/:id', adminAuth, async (req, res) => {
  try {
    const cheese = await Cheese.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cheese) {
      return res.status(404).json({ message: 'Cheese not found' });
    }
    res.json(cheese);
  } catch (error) {
    console.error('Update cheese error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/toppings/:id', adminAuth, async (req, res) => {
  try {
    const topping = await Topping.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!topping) {
      return res.status(404).json({ message: 'Topping not found' });
    }
    res.json(topping);
  } catch (error) {
    console.error('Update topping error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;