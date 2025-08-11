const Inventory = require('../models/Inventory');
const { sendInventoryAlert } = require('./emailService');

// Check inventory thresholds and send alerts
const checkInventoryThreshold = async () => {
  try {
    console.log('Checking inventory thresholds...');
    
    // Find all inventory items
    const inventoryItems = await Inventory.find().populate('itemId');
    
    const lowStockItems = [];
    const bulkOps = [];
    
    for (const item of inventoryItems) {
      const wasLowStock = item.isLowStock;
      const isCurrentlyLowStock = item.checkLowStock();
      
      if (isCurrentlyLowStock) {
        lowStockItems.push(item);
      }
      
      // Update low stock status if changed
      if (wasLowStock !== isCurrentlyLowStock) {
        bulkOps.push({
          updateOne: {
            filter: { _id: item._id },
            update: { isLowStock: isCurrentlyLowStock }
          }
        });
      }
    }
    
    // Bulk update low stock status
    if (bulkOps.length > 0) {
      await Inventory.bulkWrite(bulkOps);
    }
    
    // Send alert email if there are low stock items
    if (lowStockItems.length > 0) {
      console.log(`Found ${lowStockItems.length} low stock items`);
      await sendInventoryAlert(lowStockItems);
    } else {
      console.log('All inventory items are above threshold');
    }
    
    return lowStockItems;
  } catch (error) {
    console.error('Error checking inventory thresholds:', error);
    throw error;
  }
};

// Update inventory after order completion
const updateInventoryAfterOrder = async (orderItems) => {
  try {
    console.log('Updating inventory after order...');
    
    const bulkOps = [];
    
    for (const item of orderItems) {
      // Update pizza base inventory
      bulkOps.push({
        updateOne: {
          filter: { itemType: 'pizzaBase', itemId: item.pizzaBase },
          update: { $inc: { quantity: -item.quantity } }
        }
      });
      
      // Update sauce inventory
      bulkOps.push({
        updateOne: {
          filter: { itemType: 'sauce', itemId: item.sauce },
          update: { $inc: { quantity: -item.quantity } }
        }
      });
      
      // Update cheese inventory
      bulkOps.push({
        updateOne: {
          filter: { itemType: 'cheese', itemId: item.cheese },
          update: { $inc: { quantity: -item.quantity } }
        }
      });
      
      // Update toppings inventory
      for (const toppingId of item.toppings) {
        bulkOps.push({
          updateOne: {
            filter: { itemType: 'topping', itemId: toppingId },
            update: { $inc: { quantity: -item.quantity } }
          }
        });
      }
    }
    
    if (bulkOps.length > 0) {
      await Inventory.bulkWrite(bulkOps);
      console.log('Inventory updated successfully');
      
      // Check thresholds after update
      await checkInventoryThreshold();
    }
  } catch (error) {
    console.error('Error updating inventory after order:', error);
    throw error;
  }
};

// Get inventory summary
const getInventorySummary = async () => {
  try {
    const summary = await Inventory.aggregate([
      {
        $group: {
          _id: '$itemType',
          totalItems: { $sum: 1 },
          lowStockItems: {
            $sum: { $cond: ['$isLowStock', 1, 0] }
          },
          totalQuantity: { $sum: '$quantity' }
        }
      }
    ]);
    
    return summary;
  } catch (error) {
    console.error('Error getting inventory summary:', error);
    throw error;
  }
};

// Restock item
const restockItem = async (itemId, quantity) => {
  try {
    const item = await Inventory.findById(itemId);
    if (!item) {
      throw new Error('Inventory item not found');
    }
    
    item.quantity += quantity;
    item.checkLowStock();
    item.lastRestocked = new Date();
    
    await item.save();
    
    console.log(`Restocked ${item.itemType} item with ${quantity} units`);
    return item;
  } catch (error) {
    console.error('Error restocking item:', error);
    throw error;
  }
};

module.exports = {
  checkInventoryThreshold,
  updateInventoryAfterOrder,
  getInventorySummary,
  restockItem
};