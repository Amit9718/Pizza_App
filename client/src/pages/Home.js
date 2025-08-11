import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const features = [
    {
      title: 'Custom Pizza Builder',
      description: 'Create your perfect pizza with our interactive builder',
      image: '/images/pizza-placeholder.svg'
    },
    {
      title: 'Fresh Ingredients',
      description: 'We use only the freshest ingredients for our pizzas',
      image: '/images/margherita.svg'
    },
    {
      title: 'Fast Delivery',
      description: 'Get your pizza delivered hot and fresh in 30 minutes',
      image: '/images/pepperoni.svg'
    }
  ];

  return (
    <Container maxWidth="lg">
      {/* Enhanced Responsive Hero Header Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: { xs: 3, sm: 5, md: 7, lg: 8 },
          px: { xs: 1, sm: 2, md: 3, lg: 4 },
          background: {
            xs: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
            sm: 'linear-gradient(45deg, #ff6b35 30%, #f7931e 90%)',
            md: 'linear-gradient(45deg, #ff6b35 20%, #f7931e 80%)'
          },
          borderRadius: { xs: 1, sm: 2, md: 3 },
          color: 'white',
          my: { xs: 1, sm: 2, md: 3, lg: 4 },
          position: 'relative',
          overflow: 'hidden',
          minHeight: { 
            xs: '280px', 
            sm: '350px', 
            md: '450px', 
            lg: '500px',
            xl: '550px'
          },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {/* Background Pizza Image - Desktop Only */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            right: { md: '3%', lg: '8%', xl: '12%' },
            transform: 'translateY(-50%)',
            opacity: { md: 0.15, lg: 0.2, xl: 0.25 },
            display: { xs: 'none', md: 'block' },
            zIndex: 1
          }}
        >
          <img 
            src="/images/hero-pizza.svg" 
            alt="Hero Pizza" 
            style={{ 
              width: 'clamp(200px, 20vw, 300px)',
              height: 'clamp(200px, 20vw, 300px)',
              maxWidth: '100%',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }}
          />
        </Box>

        {/* Content Container */}
        <Box sx={{ position: 'relative', zIndex: 2, maxWidth: '800px', mx: 'auto' }}>
          <Typography 
            variant="h1" 
            component="h1" 
            gutterBottom
            sx={{
              fontSize: { 
                xs: '1.75rem', 
                sm: '2.25rem', 
                md: '2.75rem', 
                lg: '3.25rem',
                xl: '3.5rem'
              },
              fontWeight: { xs: 700, sm: 800 },
              mb: { xs: 1.5, sm: 2, md: 2.5 },
              lineHeight: { xs: 1.2, sm: 1.1 },
              textShadow: '0 2px 4px rgba(0,0,0,0.1)',
              letterSpacing: { xs: '-0.5px', sm: '-1px' }
            }}
          >
            Welcome to Pizza App
          </Typography>

          <Typography 
            variant="h5" 
            component="p" 
            gutterBottom
            sx={{
              fontSize: { 
                xs: '1rem', 
                sm: '1.2rem', 
                md: '1.4rem', 
                lg: '1.5rem',
                xl: '1.6rem'
              },
              mb: { xs: 2.5, sm: 3, md: 3.5, lg: 4 },
              maxWidth: { xs: '100%', sm: '90%', md: '80%' },
              mx: 'auto',
              lineHeight: { xs: 1.4, sm: 1.5 },
              opacity: 0.95,
              fontWeight: { xs: 400, sm: 500 }
            }}
          >
            Create your perfect pizza and get it delivered fresh to your doorstep!
          </Typography>

          {/* Action Buttons */}
          <Box sx={{ 
            mt: { xs: 2.5, sm: 3, md: 3.5, lg: 4 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 2.5, md: 3 },
            justifyContent: 'center',
            alignItems: 'center',
            maxWidth: { xs: '100%', sm: '500px' },
            mx: 'auto'
          }}>
            {user ? (
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/pizza-builder"
                sx={{
                  backgroundColor: 'white',
                  color: '#ff6b35',
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                  px: { xs: 4, sm: 5, md: 6 },
                  py: { xs: 1.5, sm: 2, md: 2.5 },
                  minWidth: { xs: '250px', sm: '200px' },
                  minHeight: { xs: '48px', sm: '52px' },
                  fontWeight: 600,
                  borderRadius: { xs: 2, sm: 3 },
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  '&:hover': {
                    backgroundColor: '#f8f8f8',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                🍕 Start Building Your Pizza
              </Button>
            ) : (
              <>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/register"
                  sx={{
                    backgroundColor: 'white',
                    color: '#ff6b35',
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                    px: { xs: 4, sm: 5, md: 6 },
                    py: { xs: 1.5, sm: 2, md: 2.5 },
                    minWidth: { xs: '250px', sm: '180px' },
                    minHeight: { xs: '48px', sm: '52px' },
                    fontWeight: 600,
                    borderRadius: { xs: 2, sm: 3 },
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    '&:hover': {
                      backgroundColor: '#f8f8f8',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  🚀 Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/login"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                    px: { xs: 4, sm: 5, md: 6 },
                    py: { xs: 1.5, sm: 2, md: 2.5 },
                    minWidth: { xs: '250px', sm: '180px' },
                    minHeight: { xs: '48px', sm: '52px' },
                    fontWeight: 600,
                    borderRadius: { xs: 2, sm: 3 },
                    borderWidth: '2px',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  👤 Login
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Box>

      {/* Enhanced Responsive Features Section */}
      <Box sx={{ 
        py: { xs: 4, sm: 5, md: 6, lg: 7 },
        px: { xs: 1, sm: 2 }
      }}>
        <Typography 
          variant="h2" 
          component="h2" 
          textAlign="center" 
          gutterBottom
          sx={{
            fontSize: { 
              xs: '1.5rem', 
              sm: '2rem', 
              md: '2.5rem', 
              lg: '3rem' 
            },
            fontWeight: { xs: 600, sm: 700 },
            mb: { xs: 2, sm: 3, md: 4 },
            color: 'text.primary'
          }}
        >
          Why Choose Us?
        </Typography>
        <Grid container spacing={{ xs: 3, sm: 4, md: 4 }} sx={{ mt: { xs: 1, sm: 2 } }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ 
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                }
              }}>
                <CardMedia
                  component="img"
                  height={isMobile ? "150" : isTablet ? "180" : "200"}
                  image={feature.image}
                  alt={feature.title}
                  sx={{
                    objectFit: 'contain',
                    backgroundColor: '#f8f9fa',
                    p: { xs: 2, sm: 3 }
                  }}
                />
                <CardContent sx={{ 
                  p: { xs: 2, sm: 3 },
                  textAlign: 'center'
                }}>
                  <Typography 
                    variant="h5" 
                    component="h3" 
                    gutterBottom
                    sx={{
                      fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                      fontWeight: 600,
                      mb: { xs: 1, sm: 1.5 }
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{
                      fontSize: { xs: '0.875rem', sm: '1rem' },
                      lineHeight: { xs: 1.4, sm: 1.6 }
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Enhanced Responsive CTA Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: { xs: 4, sm: 5, md: 6 },
          px: { xs: 2, sm: 3, md: 4 },
          backgroundColor: '#f8f9fa',
          borderRadius: { xs: 2, sm: 3 },
          my: { xs: 3, sm: 4, md: 5 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Typography 
          variant="h3" 
          component="h2" 
          gutterBottom
          sx={{
            fontSize: { 
              xs: '1.5rem', 
              sm: '2rem', 
              md: '2.5rem', 
              lg: '3rem' 
            },
            fontWeight: { xs: 600, sm: 700 },
            mb: { xs: 1.5, sm: 2, md: 2.5 },
            color: 'text.primary'
          }}
        >
          Ready to Order?
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          gutterBottom
          sx={{
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
            mb: { xs: 2.5, sm: 3, md: 3.5 },
            maxWidth: '600px',
            mx: 'auto',
            lineHeight: { xs: 1.4, sm: 1.5 }
          }}
        >
          Join thousands of satisfied customers who love our delicious pizzas
        </Typography>
        {!user && (
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
            sx={{ 
              mt: { xs: 2, sm: 2.5, md: 3 },
              px: { xs: 4, sm: 5, md: 6 },
              py: { xs: 1.5, sm: 2 },
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
              minWidth: { xs: '200px', sm: '220px' },
              minHeight: { xs: '48px', sm: '52px' },
              fontWeight: 600,
              borderRadius: { xs: 2, sm: 3 },
              boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 16px rgba(255, 107, 53, 0.4)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            🎉 Sign Up Now
          </Button>
        )}
      </Box>
    </Container>
  );
};

export default Home;