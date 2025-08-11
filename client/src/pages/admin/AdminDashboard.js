import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box
} from '@mui/material';
import { useQuery } from 'react-query';
import axios from 'axios';

const AdminDashboard = () => {
  const { data: dashboardData, isLoading } = useQuery('admin-dashboard', async () => {
    const response = await axios.get('/api/admin/dashboard');
    return response.data;
  });

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Order Statistics */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Orders
              </Typography>
              <Typography variant="h4">
                {dashboardData?.orders?.total || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Today's Orders
              </Typography>
              <Typography variant="h4">
                {dashboardData?.orders?.today || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Pending Orders
              </Typography>
              <Typography variant="h4" color="warning.main">
                {dashboardData?.orders?.pending || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Revenue
              </Typography>
              <Typography variant="h4" color="success.main">
                ₹{dashboardData?.revenue?.total || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Low Stock Alert */}
        {dashboardData?.lowStockItems?.length > 0 && (
          <Grid item xs={12}>
            <Card sx={{ backgroundColor: '#fff3cd', borderColor: '#ffeaa7' }}>
              <CardContent>
                <Typography variant="h6" color="warning.main" gutterBottom>
                  Low Stock Alert
                </Typography>
                <Typography variant="body2">
                  {dashboardData.lowStockItems.length} items are running low in stock
                </Typography>
                <Box sx={{ mt: 1 }}>
                  {dashboardData.lowStockItems.slice(0, 3).map((item) => (
                    <Typography key={item._id} variant="body2" color="text.secondary">
                      • {item.itemId.name} ({item.quantity} remaining)
                    </Typography>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Recent Orders */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Orders
              </Typography>
              {dashboardData?.recentOrders?.map((order) => (
                <Box key={order._id} sx={{ mb: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                  <Typography variant="body1">
                    Order #{order._id.slice(-6)} - {order.user.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ₹{order.totalAmount} • {new Date(order.createdAt).toLocaleString()}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;