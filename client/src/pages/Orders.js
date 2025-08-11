import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Stack,
  Alert
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Warning as WarningIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import axios from 'axios';

const Orders = () => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const queryClient = useQueryClient();

  const { data: orders = [], isLoading } = useQuery('my-orders', async () => {
    const response = await axios.get('/api/orders/my-orders');
    return response.data;
  });

  // Delete order mutation
  const deleteOrderMutation = useMutation(
    async (orderId) => {
      await axios.delete(`/api/orders/${orderId}`);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('my-orders');
        toast.success('Order deleted successfully!');
        setDeleteDialogOpen(false);
        setOrderToDelete(null);
      },
      onError: (error) => {
        const message = error.response?.data?.message || 'Failed to delete order';
        toast.error(message);
        setDeleteDialogOpen(false);
        setOrderToDelete(null);
      }
    }
  );

  const handleDeleteClick = (order) => {
    setOrderToDelete(order);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (orderToDelete) {
      deleteOrderMutation.mutate(orderToDelete._id);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setOrderToDelete(null);
  };

  const canDeleteOrder = (order) => {
    return ['pending', 'confirmed'].includes(order.status);
  };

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
        <Typography>Loading orders...</Typography>
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container 
        maxWidth="md" 
        sx={{ 
          mt: { xs: 2, sm: 3, md: 4 }, 
          textAlign: 'center',
          px: { xs: 2, sm: 3 }
        }}
      >
        <Box sx={{ py: { xs: 4, sm: 6, md: 8 } }}>
          <img 
            src="/images/pizza-placeholder.svg" 
            alt="No Orders" 
            style={{ 
              width: '120px', 
              height: '120px',
              opacity: 0.5,
              marginBottom: '24px'
            }}
          />
          <Typography 
            variant="h4" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
              mb: { xs: 2, sm: 3 }
            }}
          >
            No Orders Yet
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '0.875rem', sm: '1rem' },
              mb: { xs: 3, sm: 4 },
              maxWidth: '400px',
              mx: 'auto'
            }}
          >
            You haven't placed any orders yet. Start building your first pizza!
          </Typography>
          <Button
            variant="contained"
            component={Link}
            to="/pizza-builder"
            size="large"
            sx={{ 
              mt: 2,
              px: { xs: 3, sm: 4 },
              py: { xs: 1.5, sm: 2 },
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
          >
            Build Your Pizza
          </Button>
        </Box>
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
          mb: { xs: 2, sm: 3, md: 4 }
        }}
      >
        My Orders
      </Typography>

      <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
        {orders.map((order) => (
          <Grid item xs={12} sm={6} md={4} key={order._id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                p: { xs: 1.5, sm: 2 },
                backgroundColor: '#f8f9fa'
              }}>
                <img 
                  src="/images/pizza-placeholder.svg" 
                  alt="Pizza Order" 
                  style={{ 
                    width: '60px', 
                    height: '60px',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))'
                  }}
                />
              </Box>
              <CardContent sx={{ 
                flexGrow: 1,
                p: { xs: 2, sm: 2.5 },
                display: 'flex',
                flexDirection: 'column'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ 
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    fontWeight: 600
                  }}
                >
                  Order #{order._id.slice(-6)}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  gutterBottom
                  sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                    mb: { xs: 1.5, sm: 2 }
                  }}
                >
                  {new Date(order.createdAt).toLocaleDateString()} at{' '}
                  {new Date(order.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Typography>
                
                <Box sx={{ my: { xs: 1, sm: 1.5 } }}>
                  <Chip
                    label={getStatusText(order.status)}
                    color={getStatusColor(order.status)}
                    size="small"
                    sx={{ 
                      fontSize: { xs: '0.7rem', sm: '0.75rem' },
                      height: { xs: 24, sm: 28 }
                    }}
                  />
                </Box>
                
                <Typography 
                  variant="body2" 
                  gutterBottom
                  sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                    mb: { xs: 1, sm: 1.5 }
                  }}
                >
                  Items: {order.items.length} pizza{order.items.length > 1 ? 's' : ''}
                </Typography>
                
                <Typography 
                  variant="h6" 
                  color="primary" 
                  gutterBottom
                  sx={{ 
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    fontWeight: 600,
                    mb: { xs: 1, sm: 1.5 }
                  }}
                >
                  ₹{order.totalAmount}
                </Typography>
                
                {order.estimatedDeliveryTime && (
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    gutterBottom
                    sx={{ 
                      fontSize: { xs: '0.7rem', sm: '0.75rem' },
                      mb: { xs: 1.5, sm: 2 }
                    }}
                  >
                    Est. Delivery: {new Date(order.estimatedDeliveryTime).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Typography>
                )}
                
                <Box sx={{ mt: 'auto' }}>
                  {/* Action Buttons */}
                  <Stack direction="row" spacing={1} sx={{ mt: { xs: 1.5, sm: 2 } }}>
                    <Button
                      component={Link}
                      to={`/orders/${order._id}`}
                      variant="outlined"
                      size="small"
                      startIcon={<ViewIcon />}
                      sx={{ 
                        flex: 1,
                        fontSize: { xs: '0.7rem', sm: '0.75rem' },
                        py: { xs: 1, sm: 1.2 }
                      }}
                    >
                      View
                    </Button>
                    
                    {canDeleteOrder(order) && (
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        startIcon={<DeleteIcon />}
                        onClick={() => handleDeleteClick(order)}
                        disabled={deleteOrderMutation.isLoading}
                        sx={{ 
                          flex: 1,
                          fontSize: { xs: '0.7rem', sm: '0.75rem' },
                          py: { xs: 1, sm: 1.2 }
                        }}
                      >
                        Delete
                      </Button>
                    )}
                  </Stack>
                  
                  {/* Warning for non-deletable orders */}
                  {!canDeleteOrder(order) && (
                    <Alert 
                      severity="info" 
                      icon={<WarningIcon fontSize="small" />}
                      sx={{ 
                        mt: 1,
                        fontSize: { xs: '0.65rem', sm: '0.7rem' },
                        '& .MuiAlert-message': {
                          fontSize: 'inherit'
                        }
                      }}
                    >
                      Order cannot be deleted (already {getStatusText(order.status).toLowerCase()})
                    </Alert>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle 
          id="delete-dialog-title"
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            color: 'error.main'
          }}
        >
          <WarningIcon />
          Delete Order
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete this order?
            {orderToDelete && (
              <Box sx={{ mt: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Order #{orderToDelete._id.slice(-6)}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Amount: ₹{orderToDelete.totalAmount}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Status: {getStatusText(orderToDelete.status)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Items: {orderToDelete.items.length} pizza{orderToDelete.items.length > 1 ? 's' : ''}
                </Typography>
              </Box>
            )}
            <Typography variant="body2" sx={{ mt: 2, color: 'error.main' }}>
              This action cannot be undone.
            </Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button 
            onClick={handleDeleteCancel}
            variant="outlined"
            sx={{ mr: 1 }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDeleteConfirm}
            variant="contained"
            color="error"
            disabled={deleteOrderMutation.isLoading}
            startIcon={<DeleteIcon />}
          >
            {deleteOrderMutation.isLoading ? 'Deleting...' : 'Delete Order'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Orders;