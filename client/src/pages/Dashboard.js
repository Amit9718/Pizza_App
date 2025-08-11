import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  Chip
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import io from 'socket.io-client';

const Dashboard = () => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);
  const [orderUpdates, setOrderUpdates] = useState([]);

  // Function to get pizza image based on pizza name/type
  const getPizzaImage = (pizzaName) => {
    const name = pizzaName.toLowerCase();
    if (name.includes('margherita')) return '/images/margherita.svg';
    if (name.includes('pepperoni')) return '/images/pepperoni.svg';
    if (name.includes('veggie') || name.includes('vegetable')) return '/images/veggie.svg';
    return '/images/pizza-placeholder.svg';
  };

  // Fetch pizzas
  const { data: pizzas = [], isLoading } = useQuery('pizzas', async () => {
    const response = await axios.get('/api/pizza');
    return response.data;
  });

  // Fetch recent orders
  const { data: recentOrders = [] } = useQuery('recent-orders', async () => {
    const response = await axios.get('/api/orders/my-orders?limit=3');
    return response.data;
  });

  // Socket connection for real-time updates
  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    // Join user room for order updates
    newSocket.emit('join-room', user.id);

    // Listen for order status updates
    newSocket.on('order-status-update', (update) => {
      setOrderUpdates(prev => [update, ...prev.slice(0, 4)]);
    });

    return () => newSocket.close();
  }, [user.id]);

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      confirmed: 'info',
      preparing: 'primary',
      ready: 'success',
      out_for_delivery: 'secondary',
      delivered: 'success'
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      ready: 'Ready',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered'
    };
    return texts[status] || status;
  };

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        mt: { xs: 2, sm: 3, md: 4 }, 
        mb: { xs: 2, sm: 3, md: 4 },
        px: { xs: 1, sm: 2, md: 3 }
      }}
    >
      <Typography 
        variant="h3" 
        component="h1" 
        gutterBottom
        sx={{
          fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3rem' },
          textAlign: { xs: 'center', sm: 'left' },
          mb: { xs: 2, sm: 3 }
        }}
      >
        Welcome back, {user.name}!
      </Typography>

      {/* Order Updates */}
      {orderUpdates.length > 0 && (
        <Box sx={{ mb: { xs: 3, sm: 4 } }}>
          <Typography 
            variant="h5" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '1.25rem', sm: '1.5rem' },
              textAlign: { xs: 'center', sm: 'left' }
            }}
          >
            Recent Order Updates
          </Typography>
          {orderUpdates.map((update, index) => (
            <Box
              key={index}
              sx={{
                p: { xs: 1.5, sm: 2 },
                mb: 1,
                backgroundColor: '#f5f5f5',
                borderRadius: { xs: 1, sm: 2 },
                borderLeft: '4px solid #ff6b35',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: { xs: 1, sm: 2 }
              }}
            >
              <Typography 
                variant="body1"
                sx={{ 
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  flexGrow: 1
                }}
              >
                Order #{update.orderId.slice(-6)} status changed to{' '}
              </Typography>
              <Chip
                label={getStatusText(update.status)}
                color={getStatusColor(update.status)}
                size="small"
                sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}
              />
            </Box>
          ))}
        </Box>
      )}

      {/* Quick Actions */}
      <Box sx={{ mb: { xs: 3, sm: 4 } }}>
        <Typography 
          variant="h5" 
          gutterBottom
          sx={{ 
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
            textAlign: { xs: 'center', sm: 'left' },
            mb: { xs: 2, sm: 3 }
          }}
        >
          Quick Actions
        </Typography>
        <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Button
              component={Link}
              to="/pizza-builder"
              variant="contained"
              fullWidth
              size="large"
              sx={{ 
                py: { xs: 1.5, sm: 2 },
                fontSize: { xs: '0.875rem', sm: '1rem' },
                minHeight: { xs: 48, sm: 56 }
              }}
            >
              Build Custom Pizza
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Button
              component={Link}
              to="/orders"
              variant="outlined"
              fullWidth
              size="large"
              sx={{ 
                py: { xs: 1.5, sm: 2 },
                fontSize: { xs: '0.875rem', sm: '1rem' },
                minHeight: { xs: 48, sm: 56 }
              }}
            >
              View All Orders
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Button
              component={Link}
              to="/cart"
              variant="outlined"
              fullWidth
              size="large"
              sx={{ 
                py: { xs: 1.5, sm: 2 },
                fontSize: { xs: '0.875rem', sm: '1rem' },
                minHeight: { xs: 48, sm: 56 }
              }}
            >
              View Cart
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <Box sx={{ mb: { xs: 3, sm: 4 } }}>
          <Typography 
            variant="h5" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '1.25rem', sm: '1.5rem' },
              textAlign: { xs: 'center', sm: 'left' },
              mb: { xs: 2, sm: 3 }
            }}
          >
            Recent Orders
          </Typography>
          <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
            {recentOrders.map((order) => (
              <Grid item xs={12} sm={6} md={4} key={order._id}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Typography 
                      variant="h6" 
                      gutterBottom
                      sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
                    >
                      Order #{order._id.slice(-6)}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      gutterBottom
                      sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                    >
                      {new Date(order.createdAt).toLocaleDateString()}
                    </Typography>
                    <Typography 
                      variant="h6" 
                      color="primary" 
                      gutterBottom
                      sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
                    >
                      ₹{order.totalAmount}
                    </Typography>
                    <Chip
                      label={getStatusText(order.status)}
                      color={getStatusColor(order.status)}
                      size="small"
                      sx={{ mb: { xs: 1.5, sm: 2 } }}
                    />
                    <Box sx={{ mt: { xs: 1.5, sm: 2 } }}>
                      <Button
                        component={Link}
                        to={`/orders/${order._id}`}
                        size="small"
                        variant="outlined"
                        fullWidth
                        sx={{ 
                          fontSize: { xs: '0.75rem', sm: '0.875rem' },
                          py: { xs: 1, sm: 1.5 }
                        }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Available Pizzas */}
      <Box>
        <Typography 
          variant="h5" 
          gutterBottom
          sx={{ 
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
            textAlign: { xs: 'center', sm: 'left' },
            mb: { xs: 2, sm: 3 }
          }}
        >
          Available Pizza Varieties
        </Typography>
        <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
          {pizzas.map((pizza) => (
            <Grid item xs={12} sm={6} md={4} key={pizza._id}>
              <Card sx={{ 
                height: '100%',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                '&:hover': {
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                }
              }}>
                <CardMedia
                  component="div"
                  sx={{
                    height: { xs: 200, sm: 240, md: 280 },
                    backgroundColor: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: { xs: 2, sm: 2.5, md: 3 },
                    border: '3px solid #ff6b35',
                    borderRadius: '12px 12px 0 0',
                    background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
                  }}
                >
                  <img 
                    src={getPizzaImage(pizza.name)}
                    alt={pizza.name}
                    style={{ 
                      width: '100%',
                      maxWidth: '180px',
                      height: 'auto',
                      aspectRatio: '1',
                      objectFit: 'contain',
                      filter: 'drop-shadow(3px 3px 8px rgba(0,0,0,0.2))',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </CardMedia>
                <CardContent sx={{ 
                  flexGrow: 1,
                  p: { xs: 2, sm: 2.5, md: 3 }
                }}>
                  <Typography 
                    gutterBottom 
                    variant="h6" 
                    component="h3"
                    sx={{ 
                      fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.25rem' },
                      lineHeight: 1.3
                    }}
                  >
                    {pizza.name}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    gutterBottom
                    sx={{ 
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      lineHeight: 1.4,
                      mb: { xs: 1.5, sm: 2 }
                    }}
                  >
                    {pizza.description}
                  </Typography>
                  <Typography 
                    variant="h6" 
                    color="primary" 
                    gutterBottom
                    sx={{ 
                      fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.25rem' },
                      fontWeight: 600
                    }}
                  >
                    Starting from ₹{pizza.basePrice}
                  </Typography>
                  <Chip
                    label={pizza.category}
                    size="small"
                    color="secondary"
                    sx={{ 
                      mb: { xs: 1.5, sm: 2 },
                      fontSize: { xs: '0.7rem', sm: '0.75rem' }
                    }}
                  />
                  <Box>
                    <Button
                      component={Link}
                      to="/pizza-builder"
                      variant="contained"
                      size="small"
                      fullWidth
                      sx={{
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        py: { xs: 1, sm: 1.5 },
                        minHeight: { xs: 40, sm: 44 }
                      }}
                    >
                      Customize & Order
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default Dashboard;