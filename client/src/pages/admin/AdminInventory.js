import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminInventory = () => {
  const [restockDialog, setRestockDialog] = useState({ open: false, item: null });
  const [restockQuantity, setRestockQuantity] = useState('');
  const queryClient = useQueryClient();

  const { data: inventory = [], isLoading } = useQuery('admin-inventory', async () => {
    const response = await axios.get('/api/inventory');
    return response.data;
  });

  const restockMutation = useMutation(
    ({ itemId, quantity }) => axios.post(`/api/inventory/${itemId}/restock`, { quantity: parseInt(quantity) }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('admin-inventory');
        toast.success('Item restocked successfully');
        setRestockDialog({ open: false, item: null });
        setRestockQuantity('');
      },
      onError: () => {
        toast.error('Failed to restock item');
      }
    }
  );

  const initializeInventoryMutation = useMutation(
    () => axios.post('/api/inventory/initialize'),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('admin-inventory');
        toast.success('Inventory initialized successfully');
      },
      onError: () => {
        toast.error('Failed to initialize inventory');
      }
    }
  );

  const handleRestock = (item) => {
    setRestockDialog({ open: true, item });
  };

  const handleRestockSubmit = () => {
    if (restockDialog.item && restockQuantity) {
      restockMutation.mutate({
        itemId: restockDialog.item._id,
        quantity: restockQuantity
      });
    }
  };

  const getItemTypeColor = (type) => {
    const colors = {
      pizzaBase: 'primary',
      sauce: 'secondary',
      cheese: 'warning',
      topping: 'success'
    };
    return colors[type] || 'default';
  };

  const getItemTypeName = (type) => {
    const names = {
      pizzaBase: 'Pizza Base',
      sauce: 'Sauce',
      cheese: 'Cheese',
      topping: 'Topping'
    };
    return names[type] || type;
  };

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading inventory...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h3" component="h1">
          Inventory Management
        </Typography>
        <Button
          variant="outlined"
          onClick={() => initializeInventoryMutation.mutate()}
          disabled={initializeInventoryMutation.isLoading}
        >
          Initialize Inventory
        </Button>
      </Box>

      <Grid container spacing={3}>
        {inventory.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card sx={{ 
              border: item.isLowStock ? '2px solid #f44336' : '1px solid #e0e0e0',
              backgroundColor: item.isLowStock ? '#ffebee' : 'white'
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">
                    {item.itemId.name}
                  </Typography>
                  <Chip
                    label={getItemTypeName(item.itemType)}
                    color={getItemTypeColor(item.itemType)}
                    size="small"
                  />
                </Box>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {item.itemId.description}
                </Typography>
                
                <Box sx={{ my: 2 }}>
                  <Typography variant="h4" color={item.isLowStock ? 'error.main' : 'text.primary'}>
                    {item.quantity}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.unit} available
                  </Typography>
                </Box>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Threshold: {item.threshold} {item.unit}
                </Typography>
                
                {item.isLowStock && (
                  <Chip
                    label="Low Stock"
                    color="error"
                    size="small"
                    sx={{ mb: 2 }}
                  />
                )}
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Last restocked: {new Date(item.lastRestocked).toLocaleDateString()}
                </Typography>
                
                <Button
                  variant="contained"
                  size="small"
                  fullWidth
                  onClick={() => handleRestock(item)}
                  sx={{ mt: 2 }}
                >
                  Restock
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Restock Dialog */}
      <Dialog open={restockDialog.open} onClose={() => setRestockDialog({ open: false, item: null })}>
        <DialogTitle>
          Restock {restockDialog.item?.itemId.name}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Current stock: {restockDialog.item?.quantity} {restockDialog.item?.unit}
          </Typography>
          <TextField
            autoFocus
            margin="dense"
            label="Quantity to add"
            type="number"
            fullWidth
            variant="outlined"
            value={restockQuantity}
            onChange={(e) => setRestockQuantity(e.target.value)}
            inputProps={{ min: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRestockDialog({ open: false, item: null })}>
            Cancel
          </Button>
          <Button
            onClick={handleRestockSubmit}
            variant="contained"
            disabled={!restockQuantity || restockMutation.isLoading}
          >
            Restock
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminInventory;