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
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const queryClient = useQueryClient();

  const { data: ordersData, isLoading } = useQuery(['admin-orders', statusFilter], async () => {
    const params = statusFilter ? `?status=${statusFilter}` : '';
    const response = await axios.get(`/api/orders${params}`);
    return response.data;
  });

  const updateStatusMutation = useMutation(
    ({ orderId, status }) => axios.put(`/api/orders/${orderId}/status`, { status }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('admin-orders');
        toast.success('Order status updated successfully');
      },
      onError: () => {
        toast.error('Failed to update order status');
      }
    }
  );

  const handleStatusUpdate = (orderId, newStatus) => {
    updateStatusMutation.mutate({ orderId, status: newStatus });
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

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      pending: 'confirmed',
      confirmed: 'preparing',
      preparing: 'ready',
      ready: 'out_for_delivery',
      out_for_delivery: 'delivered'
    };
    return statusFlow[currentStatus];
  };

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading orders...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Manage Orders
      </Typography>

      <Box sx={{ mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Status</InputLabel>
          <Select
            value={statusFilter}
            label="Filter by Status"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All Orders</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="confirmed">Confirmed</MenuItem>
            <MenuItem value="preparing">Preparing</MenuItem>
            <MenuItem value="ready">Ready</MenuItem>
            <MenuItem value="out_for_delivery">Out for Delivery</MenuItem>
            <MenuItem value="delivered">Delivered</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={3}>
        {ordersData?.orders?.map((order) => (
          <Grid item xs={12} md={6} lg={4} key={order._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Order #{order._id.slice(-6)}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Customer: {order.user.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {new Date(order.createdAt).toLocaleString()}
                </Typography>
                
                <Box sx={{ my: 2 }}>
                  <Chip
                    label={getStatusText(order.status)}
                    color={getStatusColor(order.status)}
                    size="small"
                  />
                </Box>
                
                <Typography variant="body2" gutterBottom>
                  Items: {order.items.length} pizza(s)
                </Typography>
                
                <Typography variant="h6" color="primary" gutterBottom>
                  ₹{order.totalAmount}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Delivery: {order.deliveryAddress.city}
                </Typography>
                
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <Button
                    variant="contained"
                    size="small"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => handleStatusUpdate(order._id, getNextStatus(order.status))}
                    disabled={updateStatusMutation.isLoading}
                  >
                    Mark as {getStatusText(getNextStatus(order.status))}
                  </Button>
                )}
                
                {order.status === 'delivered' && (
                  <Typography variant="body2" color="success.main" sx={{ mt: 2 }}>
                    ✓ Delivered
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AdminOrders;