const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const { PizzaBase, Sauce, Cheese, Topping, Pizza } = require('../models/Pizza');
const Inventory = require('../models/Inventory');

const initializeDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pizza-app', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await PizzaBase.deleteMany({});
    await Sauce.deleteMany({});
    await Cheese.deleteMany({});
    await Topping.deleteMany({});
    await Pizza.deleteMany({});
    await Inventory.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      name: 'Admin User',
      email: 'admin@pizzaapp.com',
      password: adminPassword,
      role: 'admin',
      isEmailVerified: true
    });
    await admin.save();

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10);
    const testUser = new User({
      name: 'Test User',
      email: 'user@test.com',
      password: userPassword,
      role: 'user',
      isEmailVerified: true,
      phone: '1234567890',
      address: {
        street: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        zipCode: '12345'
      }
    });
    await testUser.save();

    console.log('Created users');

    // Create pizza bases
    const pizzaBases = [
      { name: 'Thin Crust', price: 150, description: 'Crispy and light thin crust' },
      { name: 'Thick Crust', price: 180, description: 'Fluffy and thick crust' },
      { name: 'Stuffed Crust', price: 220, description: 'Crust stuffed with cheese' },
      { name: 'Gluten-Free', price: 200, description: 'Gluten-free base for dietary needs' },
      { name: 'Whole Wheat', price: 170, description: 'Healthy whole wheat base' }
    ];

    const savedBases = [];
    for (const base of pizzaBases) {
      const pizzaBase = new PizzaBase(base);
      await pizzaBase.save();
      savedBases.push(pizzaBase);
    }

    // Create sauces
    const sauces = [
      { name: 'Tomato Basil', price: 30, description: 'Classic tomato sauce with basil' },
      { name: 'White Sauce', price: 40, description: 'Creamy white sauce' },
      { name: 'BBQ Sauce', price: 35, description: 'Tangy barbecue sauce' },
      { name: 'Pesto', price: 45, description: 'Fresh basil pesto sauce' },
      { name: 'Spicy Marinara', price: 35, description: 'Spicy tomato marinara sauce' }
    ];

    const savedSauces = [];
    for (const sauce of sauces) {
      const pizzaSauce = new Sauce(sauce);
      await pizzaSauce.save();
      savedSauces.push(pizzaSauce);
    }

    // Create cheeses
    const cheeses = [
      { name: 'Mozzarella', price: 60, description: 'Classic mozzarella cheese' },
      { name: 'Cheddar', price: 70, description: 'Sharp cheddar cheese' },
      { name: 'Parmesan', price: 80, description: 'Aged parmesan cheese' },
      { name: 'Goat Cheese', price: 90, description: 'Creamy goat cheese' },
      { name: 'Vegan Cheese', price: 85, description: 'Plant-based cheese alternative' }
    ];

    const savedCheeses = [];
    for (const cheese of cheeses) {
      const pizzaCheese = new Cheese(cheese);
      await pizzaCheese.save();
      savedCheeses.push(pizzaCheese);
    }

    // Create toppings
    const toppings = [
      // Vegetables
      { name: 'Mushrooms', price: 25, category: 'vegetable', description: 'Fresh mushrooms' },
      { name: 'Bell Peppers', price: 20, category: 'vegetable', description: 'Colorful bell peppers' },
      { name: 'Onions', price: 15, category: 'vegetable', description: 'Fresh onions' },
      { name: 'Tomatoes', price: 20, category: 'vegetable', description: 'Fresh tomatoes' },
      { name: 'Olives', price: 30, category: 'vegetable', description: 'Black and green olives' },
      { name: 'Spinach', price: 25, category: 'vegetable', description: 'Fresh spinach leaves' },
      { name: 'Jalapeños', price: 20, category: 'vegetable', description: 'Spicy jalapeño peppers' },
      { name: 'Corn', price: 20, category: 'vegetable', description: 'Sweet corn kernels' },
      
      // Meat
      { name: 'Pepperoni', price: 50, category: 'meat', description: 'Classic pepperoni slices' },
      { name: 'Italian Sausage', price: 60, category: 'meat', description: 'Spicy Italian sausage' },
      { name: 'Chicken', price: 70, category: 'meat', description: 'Grilled chicken pieces' },
      { name: 'Ham', price: 55, category: 'meat', description: 'Sliced ham' },
      { name: 'Bacon', price: 65, category: 'meat', description: 'Crispy bacon bits' },
      
      // Other
      { name: 'Pineapple', price: 25, category: 'other', description: 'Sweet pineapple chunks' },
      { name: 'Anchovies', price: 40, category: 'other', description: 'Salty anchovies' }
    ];

    const savedToppings = [];
    for (const topping of toppings) {
      const pizzaTopping = new Topping(topping);
      await pizzaTopping.save();
      savedToppings.push(pizzaTopping);
    }

    console.log('Created pizza components');

    // Create sample pizzas
    const pizzas = [
      {
        name: 'Margherita',
        description: 'Classic pizza with tomato sauce, mozzarella, and basil',
        basePrice: 250,
        category: 'vegetarian'
      },
      {
        name: 'Pepperoni Supreme',
        description: 'Loaded with pepperoni and extra cheese',
        basePrice: 350,
        category: 'non-vegetarian'
      },
      {
        name: 'Veggie Delight',
        description: 'Fresh vegetables with cheese and herbs',
        basePrice: 300,
        category: 'vegetarian'
      },
      {
        name: 'Meat Lovers',
        description: 'Pepperoni, sausage, ham, and bacon',
        basePrice: 450,
        category: 'non-vegetarian'
      },
      {
        name: 'Hawaiian',
        description: 'Ham and pineapple with cheese',
        basePrice: 320,
        category: 'non-vegetarian'
      }
    ];

    for (const pizza of pizzas) {
      const newPizza = new Pizza(pizza);
      await newPizza.save();
    }

    console.log('Created sample pizzas');

    // Initialize inventory
    const defaultQuantities = {
      pizzaBase: 50,
      sauce: 30,
      cheese: 25,
      topping: 40
    };
    
    const defaultThresholds = {
      pizzaBase: 20,
      sauce: 15,
      cheese: 10,
      topping: 25
    };

    // Initialize inventory for pizza bases
    for (const base of savedBases) {
      const inventory = new Inventory({
        itemType: 'pizzaBase',
        itemId: base._id,
        quantity: defaultQuantities.pizzaBase,
        threshold: defaultThresholds.pizzaBase,
        unit: 'pieces'
      });
      await inventory.save();
    }

    // Initialize inventory for sauces
    for (const sauce of savedSauces) {
      const inventory = new Inventory({
        itemType: 'sauce',
        itemId: sauce._id,
        quantity: defaultQuantities.sauce,
        threshold: defaultThresholds.sauce,
        unit: 'portions'
      });
      await inventory.save();
    }

    // Initialize inventory for cheeses
    for (const cheese of savedCheeses) {
      const inventory = new Inventory({
        itemType: 'cheese',
        itemId: cheese._id,
        quantity: defaultQuantities.cheese,
        threshold: defaultThresholds.cheese,
        unit: 'portions'
      });
      await inventory.save();
    }

    // Initialize inventory for toppings
    for (const topping of savedToppings) {
      const threshold = topping.category === 'meat' ? 15 : defaultThresholds.topping;
      const inventory = new Inventory({
        itemType: 'topping',
        itemId: topping._id,
        quantity: defaultQuantities.topping,
        threshold,
        unit: 'portions'
      });
      await inventory.save();
    }

    console.log('Initialized inventory');

    console.log('Database initialization completed successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@pizzaapp.com / admin123');
    console.log('User: user@test.com / user123');

  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await mongoose.connection.close();
  }
};

// Run the initialization
initializeDatabase();