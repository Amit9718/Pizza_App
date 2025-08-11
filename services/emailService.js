const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send email function
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Pizza App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '') // Strip HTML for text version
    };
    
    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
};

// Send inventory alert email
const sendInventoryAlert = async (lowStockItems) => {
  try {
    if (!lowStockItems || lowStockItems.length === 0) {
      return;
    }
    
    let itemsList = '';
    lowStockItems.forEach(item => {
      itemsList += `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;">${item.itemId.name}</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${item.itemType}</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${item.quantity}</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${item.threshold}</td>
        </tr>
      `;
    });
    
    const html = `
      <h2>🚨 Low Stock Alert - Pizza App</h2>
      <p>The following items are running low in stock and need to be restocked:</p>
      
      <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
        <thead>
          <tr style="background-color: #f2f2f2;">
            <th style="padding: 10px; border: 1px solid #ddd;">Item Name</th>
            <th style="padding: 10px; border: 1px solid #ddd;">Type</th>
            <th style="padding: 10px; border: 1px solid #ddd;">Current Stock</th>
            <th style="padding: 10px; border: 1px solid #ddd;">Threshold</th>
          </tr>
        </thead>
        <tbody>
          ${itemsList}
        </tbody>
      </table>
      
      <p>Please restock these items as soon as possible to avoid order fulfillment issues.</p>
      <p>You can manage inventory from the admin dashboard.</p>
      
      <hr>
      <p><small>This is an automated alert from Pizza App Inventory Management System.</small></p>
    `;
    
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: '🚨 Low Stock Alert - Immediate Action Required',
      html
    });
    
    console.log('Inventory alert email sent successfully');
  } catch (error) {
    console.error('Error sending inventory alert email:', error);
  }
};

// Send order notification to admin
const sendOrderNotification = async (order) => {
  try {
    let itemsList = '';
    order.items.forEach(item => {
      itemsList += `
        <li>
          ${item.pizzaBase.name} with ${item.sauce.name} sauce, ${item.cheese.name} cheese
          ${item.toppings.length > 0 ? `, Toppings: ${item.toppings.map(t => t.name).join(', ')}` : ''}
          (Qty: ${item.quantity}) - ₹${item.price}
        </li>
      `;
    });
    
    const html = `
      <h2>🍕 New Order Received - Pizza App</h2>
      <p><strong>Order ID:</strong> ${order._id}</p>
      <p><strong>Customer:</strong> ${order.user.name} (${order.user.email})</p>
      <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
      
      <h3>Order Items:</h3>
      <ul>
        ${itemsList}
      </ul>
      
      <h3>Delivery Address:</h3>
      <p>
        ${order.deliveryAddress.street}<br>
        ${order.deliveryAddress.city}, ${order.deliveryAddress.state} ${order.deliveryAddress.zipCode}<br>
        Phone: ${order.deliveryAddress.phone}
      </p>
      
      <p><strong>Estimated Delivery Time:</strong> ${order.estimatedDeliveryTime.toLocaleString()}</p>
      
      <p>Please update the order status from the admin dashboard.</p>
      
      <hr>
      <p><small>This is an automated notification from Pizza App Order Management System.</small></p>
    `;
    
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: '🍕 New Order Received - Action Required',
      html
    });
    
    console.log('Order notification email sent successfully');
  } catch (error) {
    console.error('Error sending order notification email:', error);
  }
};

module.exports = {
  sendEmail,
  sendInventoryAlert,
  sendOrderNotification
};