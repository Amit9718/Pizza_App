import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Box
} from '@mui/material';
import { useQuery } from 'react-query';
import axios from 'axios';

const AdminUsers = () => {
  const { data: usersData, isLoading } = useQuery('admin-users', async () => {
    const response = await axios.get('/api/admin/users');
    return response.data;
  });

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading users...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        User Management
      </Typography>

      <Grid container spacing={3}>
        {usersData?.users?.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {user.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {user.email}
                </Typography>
                
                {user.phone && (
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Phone: {user.phone}
                  </Typography>
                )}
                
                <Box sx={{ my: 2 }}>
                  <Chip
                    label={user.role}
                    color={user.role === 'admin' ? 'primary' : 'default'}
                    size="small"
                  />
                  {user.isEmailVerified && (
                    <Chip
                      label="Verified"
                      color="success"
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  )}
                </Box>
                
                <Typography variant="body2" color="text.secondary">
                  Joined: {new Date(user.createdAt).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AdminUsers;