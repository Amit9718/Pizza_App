import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  IconButton,
  Divider,
  TextField,
  Paper,
  Chip,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack
} from '@mui/material';
import { Delete, Add, Remove, ShoppingCart } from '@mui/icons-material';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [loading, setLoading] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      phone: user?.phone || ''
    }
  });

  const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
  };

  const processPayment = async (deliveryAddress) => {
    setLoading(true);
    
    try {
      // Prepare order items for backend
      const orderItems = cartItems.map(item => ({
        pizzaBase: item.pizzaBase._id,
        sauce: item.sauce._id,
        cheese: item.cheese._id,
        toppings: item.toppings.map(t => t._id),
        quantity: item.quantity,
        price: item.price
      }));

      // Create order
      const orderResponse = await axios.post('/api/orders/create', {
        items: orderItems,
        deliveryAddress,
        totalAmount: getCartTotal()
      });

      const { orderId, razorpayOrderId, amount, currency, key, demoMode } = orderResponse.data;

      if (demoMode) {
        // Demo mode - simulate successful payment
        try {
          const verifyResponse = await axios.post('/api/orders/verify-payment', {
            razorpay_order_id: razorpayOrderId,
            razorpay_payment_id: 'demo_payment_' + Date.now(),
            razorpay_signature: 'demo_signature',
            orderId,
            demoMode: true
          });

          toast.success('Payment successful! Your order has been placed. (Demo Mode)');
          clearCart();
          setShowCheckout(false);
          
          // Redirect to orders page
          window.location.href = '/orders';
        } catch (error) {
          console.error('Demo payment failed:', error);
          toast.error('Order processing failed. Please try again.');
        }
      } else {
        // Real Razorpay payment
        const options = {
          key,
          amount: amount * 100, // Amount in paise
          currency,
          name: 'Pizza App',
          description: 'Pizza Order Payment',
          order_id: razorpayOrderId,
          handler: async function (response) {
            try {
              // Verify payment
              const verifyResponse = await axios.post('/api/orders/verify-payment', {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderId
              });

              toast.success('Payment successful! Your order has been placed.');
              clearCart();
              setShowCheckout(false);
              
              // Redirect to orders page
              window.location.href = '/orders';
            } catch (error) {
              console.error('Payment verification failed:', error);
              toast.error('Payment verification failed. Please contact support.');
            }
          },
          prefill: {
            name: user.name,
            email: user.email,
            contact: deliveryAddress.phone
          },
          theme: {
            color: '#ff6b35'
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      toast.error('Failed to process payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (data) => {
    processPayment(data);
  };

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: { xs: 2, sm: 4 }, textAlign: 'center', px: { xs: 2, sm: 3 } }}>
        <ShoppingCart sx={{ fontSize: { xs: 60, sm: 80 }, color: 'text.secondary', mb: 2 }} />
        <Typography variant={isMobile ? "h5" : "h4"} gutterBottom>
          Your Cart is Empty
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
          Add some delicious pizzas to your cart to get started!
        </Typography>
        <Button
          variant="contained"
          href="/pizza-builder"
          size={isMobile ? "large" : "medium"}
          sx={{ mt: 2, minWidth: { xs: 200, sm: 'auto' } }}
        >
          Build Your Pizza
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, sm: 4 }, mb: { xs: 10, sm: 4 }, px: { xs: 1, sm: 2 } }}>
      <Typography 
        variant={isMobile ? "h4" : "h3"} 
        component="h1" 
        gutterBottom
        sx={{ textAlign: { xs: 'center', sm: 'left' } }}
      >
        Your Cart
      </Typography>

      <Grid container spacing={{ xs: 2, sm: 4 }}>
        <Grid item xs={12} md={8}>
          {cartItems.map((item) => (
            <Card key={item.id} sx={{ mb: 2 }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                {isMobile ? (
                  // Mobile Layout - Stacked
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <img 
                        src="/images/pizza-placeholder.svg" 
                        alt="Pizza" 
                        style={{ width: 60, height: 60, marginRight: 16 }}
                      />
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" gutterBottom>
                          Custom Pizza
                        </Typography>
                        <Typography variant="h6" color="primary" sx={{ mb: 1 }}>
                          ₹{item.price}
                        </Typography>
                      </Box>
                      <IconButton
                        onClick={() => handleRemoveItem(item.id)}
                        color="error"
                        size="small"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Chip label={`Base: ${item.pizzaBase.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                      <Chip label={`Sauce: ${item.sauce.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                      <Chip label={`Cheese: ${item.cheese.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                    </Box>
                    
                    {item.toppings.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          Toppings:
                        </Typography>
                        {item.toppings.map((topping) => (
                          <Chip
                            key={topping._id}
                            label={topping.name}
                            size="small"
                            variant="outlined"
                            sx={{ mr: 1, mb: 1 }}
                          />
                        ))}
                      </Box>
                    )}
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
                      <IconButton
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        size="large"
                      >
                        <Remove />
                      </IconButton>
                      <Typography sx={{ mx: 3, fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        size="large"
                      >
                        <Add />
                      </IconButton>
                    </Box>
                  </Box>
                ) : (
                  // Desktop Layout - Grid
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={1}>
                      <img 
                        src="/images/pizza-placeholder.svg" 
                        alt="Pizza" 
                        style={{ width: 60, height: 60 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={5}>
                      <Typography variant="h6" gutterBottom>
                        Custom Pizza
                      </Typography>
                      <Box sx={{ mb: 1 }}>
                        <Chip label={`Base: ${item.pizzaBase.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                        <Chip label={`Sauce: ${item.sauce.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                        <Chip label={`Cheese: ${item.cheese.name}`} size="small" sx={{ mr: 1, mb: 1 }} />
                      </Box>
                      {item.toppings.length > 0 && (
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Toppings:
                          </Typography>
                          {item.toppings.map((topping) => (
                            <Chip
                              key={topping._id}
                              label={topping.name}
                              size="small"
                              variant="outlined"
                              sx={{ mr: 1, mb: 1 }}
                            />
                          ))}
                        </Box>
                      )}
                    </Grid>
                    
                    <Grid item xs={12} sm={3}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Remove />
                        </IconButton>
                        <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                        <IconButton
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <Add />
                        </IconButton>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={2}>
                      <Typography variant="h6" color="primary">
                        ₹{item.price}
                      </Typography>
                    </Grid>
                    
                    <Grid item xs={12} sm={1}>
                      <IconButton
                        onClick={() => handleRemoveItem(item.id)}
                        color="error"
                      >
                        <Delete />
                      </IconButton>
                    </Grid>
                  </Grid>
                )}
              </CardContent>
            </Card>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ 
            p: { xs: 2, sm: 3 }, 
            position: { xs: 'fixed', md: 'sticky' },
            bottom: { xs: 0, md: 'auto' },
            left: { xs: 0, md: 'auto' },
            right: { xs: 0, md: 'auto' },
            top: { md: 20 },
            zIndex: { xs: 1000, md: 'auto' },
            borderRadius: { xs: '16px 16px 0 0', md: '4px' },
            boxShadow: { xs: '0 -4px 20px rgba(0,0,0,0.1)', md: '0 2px 8px rgba(0,0,0,0.1)' }
          }}>
            <Typography variant={isMobile ? "h6" : "h5"} gutterBottom>
              Order Summary
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body1">
                Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
              </Typography>
              <Typography variant="h6" color="primary">
                ₹{getCartTotal()}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant={isMobile ? "h6" : "h5"} gutterBottom>
              Total: ₹{getCartTotal()}
            </Typography>
            
            <Stack spacing={1} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => setShowCheckout(true)}
                sx={{ minHeight: { xs: 48, sm: 'auto' } }}
              >
                Proceed to Checkout
              </Button>
              
              <Button
                variant="outlined"
                fullWidth
                onClick={clearCart}
                sx={{ minHeight: { xs: 48, sm: 'auto' } }}
              >
                Clear Cart
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Checkout Dialog */}
      <Dialog
        open={showCheckout}
        onClose={() => setShowCheckout(false)}
        maxWidth="sm"
        fullWidth
        fullScreen={isMobile}
        PaperProps={{
          sx: {
            borderRadius: { xs: 0, sm: 2 },
            m: { xs: 0, sm: 2 }
          }
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant={isMobile ? "h5" : "h4"}>
            Delivery Address
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 1 }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} id="checkout-form">
            <TextField
              fullWidth
              label="Street Address"
              margin="normal"
              {...register('street', { required: 'Street address is required' })}
              error={!!errors.street}
              helperText={errors.street?.message}
              sx={{ mb: 2 }}
            />
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  margin="normal"
                  {...register('city', { required: 'City is required' })}
                  error={!!errors.city}
                  helperText={errors.city?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State"
                  margin="normal"
                  {...register('state', { required: 'State is required' })}
                  error={!!errors.state}
                  helperText={errors.state?.message}
                />
              </Grid>
            </Grid>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ZIP Code"
                  margin="normal"
                  {...register('zipCode', { required: 'ZIP code is required' })}
                  error={!!errors.zipCode}
                  helperText={errors.zipCode?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  margin="normal"
                  {...register('phone', { required: 'Phone number is required' })}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ 
          p: { xs: 2, sm: 3 }, 
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 0 }
        }}>
          <Button
            variant="outlined"
            onClick={() => setShowCheckout(false)}
            fullWidth={isMobile}
            sx={{ minHeight: { xs: 48, sm: 'auto' } }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="checkout-form"
            variant="contained"
            fullWidth={isMobile}
            disabled={loading}
            sx={{ minHeight: { xs: 48, sm: 'auto' } }}
          >
            {loading ? 'Processing...' : `Pay ₹${getCartTotal()}`}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Cart;