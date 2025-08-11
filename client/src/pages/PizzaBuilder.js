import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Chip,
  Paper,
  Divider,
  useTheme,
  useMediaQuery,
  MobileStepper
} from '@mui/material';
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { toast } from 'react-toastify';

const steps = ['Choose Base', 'Select Sauce', 'Pick Cheese', 'Add Toppings', 'Review & Add to Cart'];

const PizzaBuilder = () => {
  const { addToCart } = useCart();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [activeStep, setActiveStep] = useState(0);
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedSauce, setSelectedSauce] = useState(null);
  const [selectedCheese, setSelectedCheese] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const getToppingImage = (toppingName) => {
    const name = toppingName.toLowerCase();
    if (name.includes('mushroom')) return '/images/mushroom.svg';
    if (name.includes('pepper')) return '/images/bell-pepper.svg';
    if (name.includes('onion')) return '/images/onion.svg';
    if (name.includes('pepperoni')) return '/images/pepperoni-topping.svg';
    return '/images/pizza-placeholder.svg';
  };

  // Fetch pizza components
  const { data: bases = [] } = useQuery('pizza-bases', () =>
    axios.get('/api/pizza/bases').then(res => res.data)
  );
  
  const { data: sauces = [] } = useQuery('pizza-sauces', () =>
    axios.get('/api/pizza/sauces').then(res => res.data)
  );
  
  const { data: cheeses = [] } = useQuery('pizza-cheeses', () =>
    axios.get('/api/pizza/cheeses').then(res => res.data)
  );
  
  const { data: toppings = [] } = useQuery('pizza-toppings', () =>
    axios.get('/api/pizza/toppings').then(res => res.data)
  );

  const handleNext = () => {
    if (activeStep === 0 && !selectedBase) {
      toast.error('Please select a pizza base');
      return;
    }
    if (activeStep === 1 && !selectedSauce) {
      toast.error('Please select a sauce');
      return;
    }
    if (activeStep === 2 && !selectedCheese) {
      toast.error('Please select a cheese');
      return;
    }
    
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleToppingChange = (topping) => {
    setSelectedToppings(prev => {
      const exists = prev.find(t => t._id === topping._id);
      if (exists) {
        return prev.filter(t => t._id !== topping._id);
      } else {
        return [...prev, topping];
      }
    });
  };

  const calculateTotalPrice = () => {
    let total = 0;
    if (selectedBase) total += selectedBase.price;
    if (selectedSauce) total += selectedSauce.price;
    if (selectedCheese) total += selectedCheese.price;
    selectedToppings.forEach(topping => {
      total += topping.price;
    });
    return total * quantity;
  };

  const handleAddToCart = () => {
    const pizzaItem = {
      pizzaBase: selectedBase,
      sauce: selectedSauce,
      cheese: selectedCheese,
      toppings: selectedToppings,
      quantity,
      price: calculateTotalPrice()
    };
    
    addToCart(pizzaItem);
    
    // Reset form
    setActiveStep(0);
    setSelectedBase(null);
    setSelectedSauce(null);
    setSelectedCheese(null);
    setSelectedToppings([]);
    setQuantity(1);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <FormControl component="fieldset">
            <FormLabel component="legend">Choose your pizza base:</FormLabel>
            <RadioGroup
              value={selectedBase?._id || ''}
              onChange={(e) => {
                const base = bases.find(b => b._id === e.target.value);
                setSelectedBase(base);
              }}
            >
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {bases.map((base) => (
                  <Grid item xs={12} sm={6} md={4} key={base._id}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        border: selectedBase?._id === base._id ? '2px solid #ff6b35' : '1px solid #e0e0e0'
                      }}
                      onClick={() => setSelectedBase(base)}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                        <img 
                          src={base.name.toLowerCase().includes('thin') ? '/images/thin-crust.svg' : '/images/thick-crust.svg'}
                          alt={base.name}
                          style={{ width: 80, height: 80 }}
                        />
                      </Box>
                      <CardContent>
                        <FormControlLabel
                          value={base._id}
                          control={<Radio />}
                          label=""
                          sx={{ display: 'none' }}
                        />
                        <Typography variant="h6">{base.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {base.description}
                        </Typography>
                        <Typography variant="h6" color="primary">
                          ₹{base.price}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>
          </FormControl>
        );

      case 1:
        return (
          <FormControl component="fieldset">
            <FormLabel component="legend">Select your sauce:</FormLabel>
            <RadioGroup
              value={selectedSauce?._id || ''}
              onChange={(e) => {
                const sauce = sauces.find(s => s._id === e.target.value);
                setSelectedSauce(sauce);
              }}
            >
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {sauces.map((sauce) => (
                  <Grid item xs={12} sm={6} md={4} key={sauce._id}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        border: selectedSauce?._id === sauce._id ? '2px solid #ff6b35' : '1px solid #e0e0e0'
                      }}
                      onClick={() => setSelectedSauce(sauce)}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                        <img 
                          src={sauce.name.toLowerCase().includes('tomato') ? '/images/tomato-sauce.svg' : '/images/white-sauce.svg'}
                          alt={sauce.name}
                          style={{ width: 80, height: 80 }}
                        />
                      </Box>
                      <CardContent>
                        <FormControlLabel
                          value={sauce._id}
                          control={<Radio />}
                          label=""
                          sx={{ display: 'none' }}
                        />
                        <Typography variant="h6">{sauce.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {sauce.description}
                        </Typography>
                        <Typography variant="h6" color="primary">
                          ₹{sauce.price}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>
          </FormControl>
        );

      case 2:
        return (
          <FormControl component="fieldset">
            <FormLabel component="legend">Pick your cheese:</FormLabel>
            <RadioGroup
              value={selectedCheese?._id || ''}
              onChange={(e) => {
                const cheese = cheeses.find(c => c._id === e.target.value);
                setSelectedCheese(cheese);
              }}
            >
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {cheeses.map((cheese) => (
                  <Grid item xs={12} sm={6} md={4} key={cheese._id}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        border: selectedCheese?._id === cheese._id ? '2px solid #ff6b35' : '1px solid #e0e0e0'
                      }}
                      onClick={() => setSelectedCheese(cheese)}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                        <img 
                          src={cheese.name.toLowerCase().includes('mozzarella') ? '/images/mozzarella.svg' : '/images/cheddar.svg'}
                          alt={cheese.name}
                          style={{ width: 80, height: 80 }}
                        />
                      </Box>
                      <CardContent>
                        <FormControlLabel
                          value={cheese._id}
                          control={<Radio />}
                          label=""
                          sx={{ display: 'none' }}
                        />
                        <Typography variant="h6">{cheese.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {cheese.description}
                        </Typography>
                        <Typography variant="h6" color="primary">
                          ₹{cheese.price}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>
          </FormControl>
        );

      case 3:
        const vegetableToppings = toppings.filter(t => t.category === 'vegetable');
        const meatToppings = toppings.filter(t => t.category === 'meat');
        const otherToppings = toppings.filter(t => t.category === 'other');

        return (
          <FormControl component="fieldset">
            <FormLabel component="legend">Add toppings (optional):</FormLabel>
            <FormGroup>
              {vegetableToppings.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" gutterBottom>Vegetables</Typography>
                  <Grid container spacing={2}>
                    {vegetableToppings.map((topping) => (
                      <Grid item xs={12} sm={6} md={4} key={topping._id}>
                        <Card>
                          <Box sx={{ display: 'flex', justifyContent: 'center', p: 1 }}>
                            <img 
                              src={getToppingImage(topping.name)}
                              alt={topping.name}
                              style={{ width: 60, height: 60 }}
                            />
                          </Box>
                          <CardContent>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={selectedToppings.some(t => t._id === topping._id)}
                                  onChange={() => handleToppingChange(topping)}
                                />
                              }
                              label={
                                <Box>
                                  <Typography variant="body1">{topping.name}</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {topping.description}
                                  </Typography>
                                  <Typography variant="body2" color="primary">
                                    +₹{topping.price}
                                  </Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}

              {meatToppings.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" gutterBottom>Meat</Typography>
                  <Grid container spacing={2}>
                    {meatToppings.map((topping) => (
                      <Grid item xs={12} sm={6} md={4} key={topping._id}>
                        <Card>
                          <Box sx={{ display: 'flex', justifyContent: 'center', p: 1 }}>
                            <img 
                              src={getToppingImage(topping.name)}
                              alt={topping.name}
                              style={{ width: 60, height: 60 }}
                            />
                          </Box>
                          <CardContent>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={selectedToppings.some(t => t._id === topping._id)}
                                  onChange={() => handleToppingChange(topping)}
                                />
                              }
                              label={
                                <Box>
                                  <Typography variant="body1">{topping.name}</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {topping.description}
                                  </Typography>
                                  <Typography variant="body2" color="primary">
                                    +₹{topping.price}
                                  </Typography>
                                </Box>
                              }
                            />
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </FormGroup>
          </FormControl>
        );

      case 4:
        return (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Review Your Pizza
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6">Base:</Typography>
              <Chip label={`${selectedBase?.name} - ₹${selectedBase?.price}`} />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6">Sauce:</Typography>
              <Chip label={`${selectedSauce?.name} - ₹${selectedSauce?.price}`} />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6">Cheese:</Typography>
              <Chip label={`${selectedCheese?.name} - ₹${selectedCheese?.price}`} />
            </Box>
            
            {selectedToppings.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6">Toppings:</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {selectedToppings.map((topping) => (
                    <Chip 
                      key={topping._id} 
                      label={`${topping.name} - ₹${topping.price}`} 
                    />
                  ))}
                </Box>
              </Box>
            )}
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ mr: 2 }}>Quantity:</Typography>
              <Button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </Button>
              <Typography sx={{ mx: 2 }}>{quantity}</Typography>
              <Button onClick={() => setQuantity(quantity + 1)}>+</Button>
            </Box>
            
            <Typography variant="h4" color="primary">
              Total: ₹{calculateTotalPrice()}
            </Typography>
          </Paper>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 1, sm: 2, md: 3 }, mb: 4, px: { xs: 1, sm: 2 } }}>
      {/* Enhanced Responsive Header Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: { xs: 3, sm: 4, md: 5 },
          px: { xs: 1, sm: 2 },
          background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
          borderRadius: { xs: 2, sm: 3 },
          mb: { xs: 3, sm: 4, md: 5 },
          border: '1px solid rgba(255, 107, 53, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(247, 147, 30, 0.05) 0%, transparent 50%)',
            zIndex: 1
          }}
        />
        
        {/* Content */}
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <Typography 
            variant="h1" 
            component="h1" 
            gutterBottom
            sx={{
              fontSize: { 
                xs: '1.75rem', 
                sm: '2.25rem', 
                md: '2.75rem', 
                lg: '3rem' 
              },
              fontWeight: { xs: 700, sm: 800 },
              mb: { xs: 1.5, sm: 2 },
              color: 'text.primary',
              textShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}
          >
            🍕 Build Your Perfect Pizza
          </Typography>
          
          <Typography 
            variant="h6" 
            component="p"
            sx={{
              fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
              color: 'text.secondary',
              mb: { xs: 2, sm: 2.5 },
              maxWidth: '600px',
              mx: 'auto',
              lineHeight: 1.5
            }}
          >
            Customize every ingredient to create your dream pizza
          </Typography>

          {/* Step Indicator for Mobile */}
          {isMobile && (
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
                borderRadius: 3,
                px: 3,
                py: 1,
                border: '1px solid rgba(255, 107, 53, 0.2)'
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  fontWeight: 600,
                  color: 'primary.main'
                }}
              >
                Step {activeStep + 1} of {steps.length}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* Desktop Stepper */}
      {!isMobile && (
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      )}

      {/* Mobile Stepper */}
      {isMobile && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
            Step {activeStep + 1} of {steps.length}: {steps[activeStep]}
          </Typography>
          <MobileStepper
            steps={steps.length}
            position="static"
            activeStep={activeStep}
            sx={{
              maxWidth: 400,
              flexGrow: 1,
              mx: 'auto',
              backgroundColor: 'transparent'
            }}
            nextButton={<div />}
            backButton={<div />}
          />
        </Box>
      )}

      <Box sx={{ mb: 4 }}>
        {renderStepContent(activeStep)}
      </Box>

      {/* Navigation Buttons */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 2, sm: 0 },
        position: { xs: 'sticky', sm: 'static' },
        bottom: { xs: 16, sm: 'auto' },
        backgroundColor: { xs: 'background.paper', sm: 'transparent' },
        p: { xs: 2, sm: 0 },
        borderRadius: { xs: 2, sm: 0 },
        boxShadow: { xs: '0 -2px 8px rgba(0,0,0,0.1)', sm: 'none' }
      }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          startIcon={isMobile ? <KeyboardArrowLeft /> : undefined}
          sx={{ 
            mr: { sm: 1 },
            order: { xs: 2, sm: 1 },
            minHeight: { xs: 48, sm: 'auto' }
          }}
          size={isMobile ? "large" : "medium"}
        >
          Back
        </Button>
        
        {activeStep === steps.length - 1 ? (
          <Button
            variant="contained"
            onClick={handleAddToCart}
            size="large"
            sx={{ 
              order: { xs: 1, sm: 2 },
              minHeight: { xs: 48, sm: 'auto' }
            }}
          >
            Add to Cart - ₹{calculateTotalPrice()}
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={handleNext}
            endIcon={isMobile ? <KeyboardArrowRight /> : undefined}
            size={isMobile ? "large" : "medium"}
            sx={{ 
              order: { xs: 1, sm: 2 },
              minHeight: { xs: 48, sm: 'auto' }
            }}
          >
            Next
          </Button>
        )}
      </Box>
    </Container>
  );
};

export default PizzaBuilder;