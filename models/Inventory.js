const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemType: {
    type: String,
    enum: ['pizzaBase', 'sauce', 'cheese', 'topping'],
    required: true
  },
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'itemType'
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  threshold: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true,
    default: 'pieces'
  },
  lastRestocked: {
    type: Date,
    default: Date.now
  },
  isLowStock: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create compound index for itemType and itemId
inventorySchema.index({ itemType: 1, itemId: 1 }, { unique: true });

// Virtual to get the referenced item details
inventorySchema.virtual('item', {
  refPath: 'itemType',
  localField: 'itemId',
  foreignField: '_id',
  justOne: true
});

// Method to check if item is low in stock
inventorySchema.methods.checkLowStock = function() {
  this.isLowStock = this.quantity <= this.threshold;
  return this.isLowStock;
};

// Static method to update inventory after order
inventorySchema.statics.updateAfterOrder = async function(orderItems) {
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
    await this.bulkWrite(bulkOps);
  }
};

module.exports = mongoose.model('Inventory', inventorySchema);