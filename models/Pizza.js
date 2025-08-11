const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  image: String,
  basePrice: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    enum: ['vegetarian', 'non-vegetarian', 'vegan'],
    default: 'vegetarian'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const pizzaBaseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: String,
  isActive: {
    type: Boolean,
    default: true
  }
});

const sauceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: String,
  isActive: {
    type: Boolean,
    default: true
  }
});

const cheeseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: String,
  isActive: {
    type: Boolean,
    default: true
  }
});

const toppingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    enum: ['vegetable', 'meat', 'other'],
    required: true
  },
  description: String,
  isActive: {
    type: Boolean,
    default: true
  }
});

const Pizza = mongoose.model('Pizza', pizzaSchema);
const PizzaBase = mongoose.model('PizzaBase', pizzaBaseSchema);
const Sauce = mongoose.model('Sauce', sauceSchema);
const Cheese = mongoose.model('Cheese', cheeseSchema);
const Topping = mongoose.model('Topping', toppingSchema);

module.exports = {
  Pizza,
  PizzaBase,
  Sauce,
  Cheese,
  Topping
};