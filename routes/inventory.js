const express = require('express');
const Inventory = require('../models/Inventory');
const { PizzaBase, Sauce, Cheese, Topping } = require('../models/Pizza');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all inventory items
router.get('/', adminAuth, async (req, res) => {
  try {
    const inventory = await Inventory.find()
      .populate('itemId')
      .sort({ itemType: 1, 'itemId.name': 1 });
    
    res.json(inventory);
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get inventory by type
router.get('/:type', adminAuth, async (req, res) => {
  try {
    const { type } = req.params;
    const inventory = await Inventory.find({ itemType: type })
      .populate('itemId')
      .sort({ 'itemId.name': 1 });
    
    res.json(inventory);
  } catch (error) {
    console.error('Get inventory by type error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add inventory item
router.post('/', adminAuth, async (req, res) => {
  try {
    const { itemType, itemId, quantity, threshold, unit = 'pieces' } = req.body;
    
    // Check if inventory item already exists
    const existingItem = await Inventory.findOne({ itemType, itemId });
    if (existingItem) {
      return res.status(400).json({ message: 'Inventory item already exists' });
    }
    
    const inventoryItem = new Inventory({
      itemType,
      itemId,
      quantity,
      threshold,
      unit
    });
    
    inventoryItem.checkLowStock();
    await inventoryItem.save();
    
    const populatedItem = await Inventory.findById(inventoryItem._id).populate('itemId');
    res.status(201).json(populatedItem);
  } catch (error) {
    console.error('Add inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update inventory item
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { quantity, threshold, unit } = req.body;
    
    const inventoryItem = await Inventory.findById(req.params.id);
    if (!inventoryItem) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }
    
    if (quantity !== undefined) inventoryItem.quantity = quantity;
    if (threshold !== undefined) inventoryItem.threshold = threshold;
    if (unit !== undefined) inventoryItem.unit = unit;
    
    inventoryItem.checkLowStock();
    inventoryItem.lastRestocked = new Date();
    await inventoryItem.save();
    
    const populatedItem = await Inventory.findById(inventoryItem._id).populate('itemId');
    res.json(populatedItem);
  } catch (error) {
    console.error('Update inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Restock inventory item
router.post('/:id/restock', adminAuth, async (req, res) => {
  try {
    const { quantity } = req.body;
    
    const inventoryItem = await Inventory.findById(req.params.id);
    if (!inventoryItem) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }
    
    inventoryItem.quantity += quantity;
    inventoryItem.checkLowStock();
    inventoryItem.lastRestocked = new Date();
    await inventoryItem.save();
    
    const populatedItem = await Inventory.findById(inventoryItem._id).populate('itemId');
    res.json(populatedItem);
  } catch (error) {
    console.error('Restock inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get low stock items
router.get('/alerts/low-stock', adminAuth, async (req, res) => {
  try {
    const lowStockItems = await Inventory.find({ isLowStock: true })
      .populate('itemId')
      .sort({ quantity: 1 });
    
    res.json(lowStockItems);
  } catch (error) {
    console.error('Get low stock items error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Initialize inventory for existing items
router.post('/initialize', adminAuth, async (req, res) => {
  try {
    const defaultQuantities = {
      pizzaBase: 50,
      sauce: 30,
      cheese: 25,
      topping: 40
    };
    
    const defaultThresholds = {
      pizzaBase: parseInt(process.env.PIZZA_BASE_THRESHOLD) || 20,
      sauce: parseInt(process.env.SAUCE_THRESHOLD) || 15,
      cheese: parseInt(process.env.CHEESE_THRESHOLD) || 10,
      topping: parseInt(process.env.VEGGIES_THRESHOLD) || 25
    };
    
    // Initialize pizza bases
    const pizzaBases = await PizzaBase.find();
    for (const base of pizzaBases) {
      const existing = await Inventory.findOne({ itemType: 'pizzaBase', itemId: base._id });
      if (!existing) {
        await new Inventory({
          itemType: 'pizzaBase',
          itemId: base._id,
          quantity: defaultQuantities.pizzaBase,
          threshold: defaultThresholds.pizzaBase
        }).save();
      }
    }
    
    // Initialize sauces
    const sauces = await Sauce.find();
    for (const sauce of sauces) {
      const existing = await Inventory.findOne({ itemType: 'sauce', itemId: sauce._id });
      if (!existing) {
        await new Inventory({
          itemType: 'sauce',
          itemId: sauce._id,
          quantity: defaultQuantities.sauce,
          threshold: defaultThresholds.sauce
        }).save();
      }
    }
    
    // Initialize cheeses
    const cheeses = await Cheese.find();
    for (const cheese of cheeses) {
      const existing = await Inventory.findOne({ itemType: 'cheese', itemId: cheese._id });
      if (!existing) {
        await new Inventory({
          itemType: 'cheese',
          itemId: cheese._id,
          quantity: defaultQuantities.cheese,
          threshold: defaultThresholds.cheese
        }).save();
      }
    }
    
    // Initialize toppings
    const toppings = await Topping.find();
    for (const topping of toppings) {
      const existing = await Inventory.findOne({ itemType: 'topping', itemId: topping._id });
      if (!existing) {
        const threshold = topping.category === 'meat' ? 
          parseInt(process.env.MEAT_THRESHOLD) || 15 : 
          defaultThresholds.topping;
        
        await new Inventory({
          itemType: 'topping',
          itemId: topping._id,
          quantity: defaultQuantities.topping,
          threshold
        }).save();
      }
    }
    
    res.json({ message: 'Inventory initialized successfully' });
  } catch (error) {
    console.error('Initialize inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;