import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Box,
  Divider,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Alert,
  Stack
} from '@mui/material';
import {
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  Warning as WarningIcon
} from '@mui/icons-material';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import axios from 'axios';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  const { data: order, isLoading } = useQuery(['order', id], async () => {
    const response = await axios.get(`/api/orders/${id}`);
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
        navigate('/orders');
      },
      onError: (error) => {
        const message = error.response?.data?.message || 'Failed to delete order';
        toast.error(message);
        setDeleteDialogOpen(false);
      }
    }
  );

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    deleteOrderMutation.mutate(id);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const canDeleteOrder = (order) => {
    return order && ['pending', 'confirmed'].includes(order.status);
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
        <Typography>Loading order details...</Typography>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container>
        <Typography>Order not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header with Action Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h3" component="h1">
          Order Details
        </Typography>
        
        <Stack direction="row" spacing={2}>
          <Button
            component={Link}
            to="/orders"
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            sx={{ minWidth: 120 }}
          >
            Back to Orders
          </Button>
          
          {canDeleteOrder(order) && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDeleteClick}
              disabled={deleteOrderMutation.isLoading}
              sx={{ minWidth: 120 }}
            >
              Delete Order
            </Button>
          )}
        </Stack>
      </Box>

      {/* Warning Alert for Non-Deletable Orders */}
      {!canDeleteOrder(order) && (
        <Alert 
          severity="info" 
          icon={<WarningIcon />}
          sx={{ mb: 3 }}
        >
          This order cannot be deleted because it is already {getStatusText(order.status).toLowerCase()}.
          You can only delete orders that are pending or confirmed.
        </Alert>
      )}

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Order #{order._id.slice(-6)}
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Placed on: {new Date(order.createdAt).toLocaleString()}
                </Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Chip
                  label={getStatusText(order.status)}
                  color={getStatusColor(order.status)}
                />
              </Box>
              
              {order.estimatedDeliveryTime && (
                <Typography variant="body2" color="text.secondary">
                  Estimated Delivery: {new Date(order.estimatedDeliveryTime).toLocaleString()}
                </Typography>
              )}
              
              {order.actualDeliveryTime && (
                <Typography variant="body2" color="success.main">
                  Delivered at: {new Date(order.actualDeliveryTime).toLocaleString()}
                </Typography>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Items
              </Typography>
              
              {order.items.map((item, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Paper sx={{ p: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Custom Pizza (Qty: {item.quantity})
                    </Typography>
                    
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body2" color="text.secondary">
                          Base: {item.pizzaBase.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Sauce: {item.sauce.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Cheese: {item.cheese.name}
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={12} sm={6}>
                        {item.toppings.length > 0 && (
                          <Box>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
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
                    </Grid>
                    
                    <Divider sx={{ my: 1 }} />
                    
                    <Typography variant="h6" color="primary">
                      ₹{item.price}
                    </Typography>
                  </Paper>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Delivery Address
              </Typography>
              
              <Typography variant="body2">
                {order.deliveryAddress.street}
              </Typography>
              <Typography variant="body2">
                {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}
              </Typography>
              <Typography variant="body2">
                Phone: {order.deliveryAddress.phone}
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Summary
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">
                  Items ({order.items.reduce((sum, item) => sum + item.quantity, 0)})
                </Typography>
                <Typography variant="body2">
                  ₹{order.totalAmount}
                </Typography>
              </Box>
              
              <Divider sx={{ my: 1 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" color="primary">
                  ₹{order.totalAmount}
                </Typography>
              </Box>
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Payment Status: {order.paymentStatus}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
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
            {order && (
              <Box sx={{ mt: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Order #{order._id.slice(-6)}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Amount: ₹{order.totalAmount}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Status: {getStatusText(order.status)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Items: {order.items.length} pizza{order.items.length > 1 ? 's' : ''}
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

export default OrderDetails;