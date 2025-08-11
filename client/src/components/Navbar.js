import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
  Avatar,
  ListItemButton,
  Collapse,
  Chip
} from '@mui/material';
import {
  ShoppingCart,
  AccountCircle,
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  LocalPizza,
  Receipt,
  AdminPanelSettings,
  Inventory,
  People,
  Login,
  PersonAdd,
  Close as CloseIcon,
  Home as HomeIcon,
  ExpandLess,
  ExpandMore,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const theme = useTheme();
  
  // Enhanced responsive breakpoints for perfect mobile experience
  const isXsScreen = useMediaQuery('(max-width: 599px)'); // Mobile phones
  const isSmScreen = useMediaQuery('(max-width: 899px)'); // Tablets and small devices
  const isMobile = useMediaQuery('(max-width: 1199px)'); // All mobile devices
  const isDesktop = useMediaQuery('(min-width: 1200px)'); // Desktop only
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);

  // Close drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    setMobileOpen(false);
    navigate('/');
  };

  const handleNavClick = (path) => {
    setMobileOpen(false);
    if (path) navigate(path);
  };

  const handleAdminMenuToggle = () => {
    setAdminMenuOpen(!adminMenuOpen);
  };

  // Enhanced mobile drawer content - Properly responsive for small devices
  const drawer = (
    <Box 
      sx={{ 
        width: isXsScreen ? '100vw' : 320,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        // Enhanced mobile responsiveness
        '@media (max-width: 599px)': {
          width: '100vw !important'
        }
      }}
    >
      {/* Enhanced Header with close button - Properly responsive */}
      <Box sx={{ 
        p: { xs: 2, sm: 3 }, 
        textAlign: 'center', 
        backgroundColor: '#ff6b35', 
        color: 'white',
        position: 'relative',
        minHeight: { xs: 100, sm: 120 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {/* Enhanced Close button for mobile */}
        {isXsScreen && (
          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              position: 'absolute',
              top: { xs: 8, sm: 12 },
              right: { xs: 8, sm: 12 },
              color: 'white',
              minWidth: { xs: 48, sm: 44 },
              minHeight: { xs: 48, sm: 44 },
              width: { xs: 48, sm: 44 },
              height: { xs: 48, sm: 44 },
              borderRadius: 1,
              backgroundColor: 'rgba(255,255,255,0.1)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.2)'
              },
              '&:active': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              },
              // Enhanced touch target
              '@media (max-width: 599px)': {
                minWidth: '48px !important',
                minHeight: '48px !important',
                top: '8px !important',
                right: '8px !important'
              }
            }}
          >
            <CloseIcon sx={{ fontSize: { xs: '1.5rem', sm: '1.25rem' } }} />
          </IconButton>
        )}
        
        <Avatar
          sx={{
            width: { xs: 50, sm: 60 },
            height: { xs: 50, sm: 60 },
            mx: 'auto',
            mb: { xs: 0.5, sm: 1 },
            backgroundColor: 'rgba(255,255,255,0.2)',
            border: '2px solid rgba(255,255,255,0.3)',
            // Enhanced mobile responsiveness
            '@media (max-width: 599px)': {
              width: '48px !important',
              height: '48px !important'
            }
          }}
        >
          <img 
            src="/images/pizza-placeholder.svg" 
            alt="Pizza Logo" 
            style={{ 
              width: isXsScreen ? '28px' : '40px', 
              height: isXsScreen ? '28px' : '40px',
              maxWidth: '100%',
              maxHeight: '100%'
            }}
          />
        </Avatar>
        
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 'bold', 
            mb: { xs: 0.5, sm: 0.5 },
            fontSize: { xs: '1rem', sm: '1.25rem' },
            // Enhanced mobile responsiveness
            '@media (max-width: 599px)': {
              fontSize: '0.9rem !important'
            }
          }}
        >
          Pizza App
        </Typography>
        
        {user && (
          <Box sx={{ textAlign: 'center' }}>
            <Typography 
              variant="body2" 
              sx={{ 
                opacity: 0.9, 
                mb: { xs: 0.5, sm: 0.5 },
                fontSize: { xs: '0.75rem', sm: '0.875rem' }
              }}
            >
              Welcome back!
            </Typography>
            <Chip 
              label={user.name} 
              size="small" 
              sx={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
                height: { xs: 24, sm: 28 },
                border: '1px solid rgba(255,255,255,0.3)',
                // Enhanced mobile responsiveness
                '@media (max-width: 599px)': {
                  fontSize: '0.65rem !important',
                  height: '22px !important'
                }
              }} 
            />
          </Box>
        )}
      </Box>
      
      {/* Navigation List */}
      <List sx={{ flexGrow: 1, py: 0 }}>
        {/* Home Link */}
        <ListItemButton
          component={Link}
          to="/"
          onClick={() => handleNavClick('/')}
          sx={{
            minHeight: 56,
            px: 3,
            py: 2,
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            backgroundColor: location.pathname === '/' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
          }}
        >
          <ListItemIcon sx={{ minWidth: 48 }}>
            <HomeIcon color={location.pathname === '/' ? 'primary' : 'inherit'} />
          </ListItemIcon>
          <ListItemText 
            primary="Home" 
            primaryTypographyProps={{
              fontWeight: location.pathname === '/' ? 'bold' : 'normal',
              color: location.pathname === '/' ? 'primary.main' : 'inherit'
            }}
          />
        </ListItemButton>

        {user ? (
          <>
            {user.role === 'user' && (
              <>
                <ListItemButton
                  component={Link}
                  to="/dashboard"
                  onClick={() => handleNavClick('/dashboard')}
                  sx={{
                    minHeight: 56,
                    px: 3,
                    py: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: location.pathname === '/dashboard' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <DashboardIcon color={location.pathname === '/dashboard' ? 'primary' : 'inherit'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Dashboard" 
                    primaryTypographyProps={{
                      fontWeight: location.pathname === '/dashboard' ? 'bold' : 'normal',
                      color: location.pathname === '/dashboard' ? 'primary.main' : 'inherit'
                    }}
                  />
                </ListItemButton>

                <ListItemButton
                  component={Link}
                  to="/pizza-builder"
                  onClick={() => handleNavClick('/pizza-builder')}
                  sx={{
                    minHeight: 56,
                    px: 3,
                    py: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: location.pathname === '/pizza-builder' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <LocalPizza color={location.pathname === '/pizza-builder' ? 'primary' : 'inherit'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Build Pizza" 
                    primaryTypographyProps={{
                      fontWeight: location.pathname === '/pizza-builder' ? 'bold' : 'normal',
                      color: location.pathname === '/pizza-builder' ? 'primary.main' : 'inherit'
                    }}
                  />
                </ListItemButton>

                <ListItemButton
                  component={Link}
                  to="/orders"
                  onClick={() => handleNavClick('/orders')}
                  sx={{
                    minHeight: 56,
                    px: 3,
                    py: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: location.pathname === '/orders' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <Receipt color={location.pathname === '/orders' ? 'primary' : 'inherit'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary="My Orders" 
                    primaryTypographyProps={{
                      fontWeight: location.pathname === '/orders' ? 'bold' : 'normal',
                      color: location.pathname === '/orders' ? 'primary.main' : 'inherit'
                    }}
                  />
                </ListItemButton>

                <ListItemButton
                  component={Link}
                  to="/cart"
                  onClick={() => handleNavClick('/cart')}
                  sx={{
                    minHeight: 56,
                    px: 3,
                    py: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: location.pathname === '/cart' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <Badge badgeContent={getCartItemsCount()} color="secondary">
                      <ShoppingCart color={location.pathname === '/cart' ? 'primary' : 'inherit'} />
                    </Badge>
                  </ListItemIcon>
                  <ListItemText 
                    primary="Cart" 
                    secondary={getCartItemsCount() > 0 ? `${getCartItemsCount()} items` : null}
                    primaryTypographyProps={{
                      fontWeight: location.pathname === '/cart' ? 'bold' : 'normal',
                      color: location.pathname === '/cart' ? 'primary.main' : 'inherit'
                    }}
                  />
                </ListItemButton>
              </>
            )}

            {user.role === 'admin' && (
              <>
                <ListItemButton
                  onClick={handleAdminMenuToggle}
                  sx={{
                    minHeight: 56,
                    px: 3,
                    py: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: location.pathname.startsWith('/admin') ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 48 }}>
                    <AdminPanelSettings color={location.pathname.startsWith('/admin') ? 'primary' : 'inherit'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Admin Panel" 
                    primaryTypographyProps={{
                      fontWeight: location.pathname.startsWith('/admin') ? 'bold' : 'normal',
                      color: location.pathname.startsWith('/admin') ? 'primary.main' : 'inherit'
                    }}
                  />
                  {adminMenuOpen ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>

                <Collapse in={adminMenuOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    <ListItemButton
                      component={Link}
                      to="/admin"
                      onClick={() => handleNavClick('/admin')}
                      sx={{
                        pl: 6,
                        minHeight: 48,
                        backgroundColor: location.pathname === '/admin' ? 'rgba(255, 107, 53, 0.05)' : 'transparent'
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <DashboardIcon fontSize="small" color={location.pathname === '/admin' ? 'primary' : 'inherit'} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Dashboard" 
                        primaryTypographyProps={{ fontSize: '0.875rem' }}
                      />
                    </ListItemButton>

                    <ListItemButton
                      component={Link}
                      to="/admin/orders"
                      onClick={() => handleNavClick('/admin/orders')}
                      sx={{
                        pl: 6,
                        minHeight: 48,
                        backgroundColor: location.pathname === '/admin/orders' ? 'rgba(255, 107, 53, 0.05)' : 'transparent'
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <Receipt fontSize="small" color={location.pathname === '/admin/orders' ? 'primary' : 'inherit'} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Orders" 
                        primaryTypographyProps={{ fontSize: '0.875rem' }}
                      />
                    </ListItemButton>

                    <ListItemButton
                      component={Link}
                      to="/admin/inventory"
                      onClick={() => handleNavClick('/admin/inventory')}
                      sx={{
                        pl: 6,
                        minHeight: 48,
                        backgroundColor: location.pathname === '/admin/inventory' ? 'rgba(255, 107, 53, 0.05)' : 'transparent'
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <Inventory fontSize="small" color={location.pathname === '/admin/inventory' ? 'primary' : 'inherit'} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Inventory" 
                        primaryTypographyProps={{ fontSize: '0.875rem' }}
                      />
                    </ListItemButton>

                    <ListItemButton
                      component={Link}
                      to="/admin/users"
                      onClick={() => handleNavClick('/admin/users')}
                      sx={{
                        pl: 6,
                        minHeight: 48,
                        backgroundColor: location.pathname === '/admin/users' ? 'rgba(255, 107, 53, 0.05)' : 'transparent'
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <People fontSize="small" color={location.pathname === '/admin/users' ? 'primary' : 'inherit'} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Users" 
                        primaryTypographyProps={{ fontSize: '0.875rem' }}
                      />
                    </ListItemButton>
                  </List>
                </Collapse>
              </>
            )}
            
            <Divider sx={{ my: 1 }} />
            
            <ListItemButton
              onClick={handleLogout}
              sx={{
                minHeight: 56,
                px: 3,
                py: 2,
                color: 'error.main'
              }}
            >
              <ListItemIcon sx={{ minWidth: 48 }}>
                <LogoutIcon color="error" />
              </ListItemIcon>
              <ListItemText 
                primary="Logout" 
                primaryTypographyProps={{ color: 'error.main' }}
              />
            </ListItemButton>
          </>
        ) : (
          <>
            <ListItemButton
              component={Link}
              to="/login"
              onClick={() => handleNavClick('/login')}
              sx={{
                minHeight: 56,
                px: 3,
                py: 2,
                borderBottom: '1px solid rgba(0,0,0,0.05)',
                backgroundColor: location.pathname === '/login' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
              }}
            >
              <ListItemIcon sx={{ minWidth: 48 }}>
                <Login color={location.pathname === '/login' ? 'primary' : 'inherit'} />
              </ListItemIcon>
              <ListItemText 
                primary="Login" 
                primaryTypographyProps={{
                  fontWeight: location.pathname === '/login' ? 'bold' : 'normal',
                  color: location.pathname === '/login' ? 'primary.main' : 'inherit'
                }}
              />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/register"
              onClick={() => handleNavClick('/register')}
              sx={{
                minHeight: 56,
                px: 3,
                py: 2,
                borderBottom: '1px solid rgba(0,0,0,0.05)',
                backgroundColor: location.pathname === '/register' ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
              }}
            >
              <ListItemIcon sx={{ minWidth: 48 }}>
                <PersonAdd color={location.pathname === '/register' ? 'primary' : 'inherit'} />
              </ListItemIcon>
              <ListItemText 
                primary="Register" 
                primaryTypographyProps={{
                  fontWeight: location.pathname === '/register' ? 'bold' : 'normal',
                  color: location.pathname === '/register' ? 'primary.main' : 'inherit'
                }}
              />
            </ListItemButton>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="static" 
        sx={{ 
          zIndex: theme.zIndex.drawer + 1,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          // Enhanced mobile responsiveness
          '@media (max-width: 599px)': {
            '& .MuiToolbar-root': {
              minHeight: '56px !important',
              padding: '0 8px !important'
            }
          }
        }}
      >
        <Toolbar 
          sx={{ 
            minHeight: { xs: 56, sm: 64, md: 68 },
            px: { xs: 1, sm: 2, md: 3 },
            gap: { xs: 1, sm: 1, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: '100%',
            maxWidth: '100vw',
            overflow: 'hidden',
            // Fix spacing issues on small devices
            '@media (max-width: 599px)': {
              paddingLeft: '8px !important',
              paddingRight: '8px !important',
              gap: '8px !important',
              minHeight: '56px !important'
            }
          }}
        >
          {/* Enhanced Mobile menu button - Properly responsive */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open navigation menu"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ 
                mr: { xs: 0.5, sm: 1, md: 2 },
                minWidth: { xs: 48, sm: 44 },
                minHeight: { xs: 48, sm: 44 },
                width: { xs: 48, sm: 44 },
                height: { xs: 48, sm: 44 },
                borderRadius: { xs: 1, sm: 2 },
                padding: { xs: '12px', sm: '10px' },
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)'
                },
                '&:active': {
                  backgroundColor: 'rgba(255,255,255,0.2)'
                },
                // Enhanced touch target for mobile
                '@media (max-width: 599px)': {
                  minWidth: '48px !important',
                  minHeight: '48px !important',
                  padding: '12px !important'
                }
              }}
            >
              <MenuIcon sx={{ 
                fontSize: { xs: '1.5rem', sm: '1.25rem' }
              }} />
            </IconButton>
          )}

          {/* Fixed Logo and Title - No spacing issues on small devices */}
          {!user || isDesktop ? (
            // Show logo and title for non-logged users OR on desktop
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                flexGrow: 1,
                cursor: 'pointer',
                minWidth: 0,
                maxWidth: { xs: 'calc(100vw - 120px)', sm: 'none' },
                // Fix container spacing
                '@media (max-width: 599px)': {
                  maxWidth: 'calc(100vw - 100px) !important'
                }
              }}
              component={Link}
              to="/"
            >
              <Avatar
                sx={{
                  width: { xs: 32, sm: 36, md: 40 },
                  height: { xs: 32, sm: 36, md: 40 },
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  mr: { xs: 1, sm: 1.5 },
                  flexShrink: 0,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.2)'
                  },
                  // Enhanced mobile responsiveness
                  '@media (max-width: 599px)': {
                    width: '28px !important',
                    height: '28px !important',
                    marginRight: '8px !important'
                  }
                }}
              >
                <img 
                  src="/images/pizza-placeholder.svg" 
                  alt="Pizza Logo" 
                  style={{ 
                    width: isXsScreen ? '16px' : '20px', 
                    height: isXsScreen ? '16px' : '20px',
                    maxWidth: '100%',
                    maxHeight: '100%'
                  }}
                />
              </Avatar>

              <Typography
                variant="h6"
                sx={{
                  textDecoration: 'none',
                  color: 'inherit',
                  fontSize: { 
                    xs: '0.8rem', 
                    sm: '0.9rem', 
                    md: '1rem',
                    lg: '1.1rem'
                  },
                  fontWeight: { xs: 600, sm: 700 },
                  letterSpacing: { xs: '-0.5px', sm: '-0.25px' },
                  lineHeight: 1,
                  '&:hover': {
                    opacity: 0.8
                  },
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  minWidth: 0,
                  flexShrink: 1,
                  display: 'block',
                  // Prevent text wrapping on all small devices
                  '@media (max-width: 599px)': {
                    fontSize: '0.75rem !important',
                    fontWeight: '600 !important',
                    letterSpacing: '-0.75px !important',
                    lineHeight: '1 !important',
                    whiteSpace: 'nowrap !important',
                    overflow: 'hidden !important',
                    textOverflow: 'ellipsis !important',
                    maxWidth: '80px !important'
                  },
                  '@media (max-width: 480px)': {
                    fontSize: '0.7rem !important',
                    maxWidth: '70px !important'
                  },
                  '@media (max-width: 400px)': {
                    fontSize: '0.65rem !important',
                    maxWidth: '60px !important'
                  }
                }}
              >
                {isXsScreen ? 'Pizza' : 'Pizza App'}
              </Typography>
            </Box>
          ) : (
            // For logged-in users on mobile: spacer with proper flex
            <Box sx={{ 
              flexGrow: 1, 
              minWidth: 0,
              display: 'flex',
              alignItems: 'center'
            }} />
          )}

          {/* Desktop Navigation - Only show on large screens (≥1200px) */}
          {isDesktop && user && (
            <Box sx={{ 
              display: { xs: 'none', lg: 'flex' },
              alignItems: 'center', 
              gap: { lg: 0.5, xl: 1 },
              ml: { lg: 1, xl: 2 },
              flexShrink: 0,
              // Ensure it doesn't show on smaller screens
              '@media (max-width: 1199px)': {
                display: 'none !important'
              }
            }}>
              {user.role === 'user' && (
                <>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/dashboard" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { lg: 0.5, xl: 1 },
                      py: 0.5,
                      fontSize: { lg: '0.7rem', xl: '0.75rem' },
                      borderRadius: 1,
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    DASHBOARD
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/pizza-builder" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { lg: 0.5, xl: 1 },
                      py: 0.5,
                      fontSize: { lg: '0.7rem', xl: '0.75rem' },
                      borderRadius: 1,
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    BUILD PIZZA
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/orders" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { lg: 0.5, xl: 1 },
                      py: 0.5,
                      fontSize: { lg: '0.7rem', xl: '0.75rem' },
                      borderRadius: 1,
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    MY ORDERS
                  </Button>
                  <IconButton 
                    color="inherit" 
                    component={Link} 
                    to="/cart"
                    sx={{
                      minWidth: { lg: 40, xl: 44 },
                      minHeight: { lg: 40, xl: 44 },
                      width: { lg: 40, xl: 44 },
                      height: { lg: 40, xl: 44 },
                      borderRadius: 1,
                      ml: 0.5,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    <Badge 
                      badgeContent={getCartItemsCount()} 
                      color="secondary"
                      sx={{
                        '& .MuiBadge-badge': {
                          fontSize: { lg: '0.65rem', xl: '0.7rem' },
                          minWidth: { lg: 16, xl: 18 },
                          height: { lg: 16, xl: 18 }
                        }
                      }}
                    >
                      <ShoppingCart sx={{ fontSize: { lg: '1.1rem', xl: '1.25rem' } }} />
                    </Badge>
                  </IconButton>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { sm: 1, md: 2 },
                      fontSize: { sm: '0.75rem', md: '0.875rem' },
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Admin
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/orders" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { sm: 1, md: 2 },
                      fontSize: { sm: '0.75rem', md: '0.875rem' },
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Orders
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/inventory" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { sm: 1, md: 2 },
                      fontSize: { sm: '0.75rem', md: '0.875rem' },
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Inventory
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/users" 
                    size="small"
                    sx={{
                      minWidth: 'auto',
                      px: { sm: 1, md: 2 },
                      fontSize: { sm: '0.75rem', md: '0.875rem' },
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Users
                  </Button>
                </>
              )}

              <IconButton
                size="large"
                aria-label="account menu"
                onClick={handleMenu}
                color="inherit"
                sx={{
                  minWidth: 44,
                  minHeight: 44,
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                <AccountCircle />
              </IconButton>
            </Box>
          )}

          {/* Desktop Login/Register - Only show on desktop */}
          {isDesktop && !user && (
            <Box sx={{ 
              display: 'flex', 
              gap: 1,
              ml: 2
            }}>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login" 
                size="small"
                sx={{
                  borderRadius: 2,
                  px: 2,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                Login
              </Button>
              <Button 
                color="inherit" 
                component={Link} 
                to="/register" 
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 2,
                  borderColor: 'rgba(255,255,255,0.5)',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderColor: 'rgba(255,255,255,0.8)'
                  }
                }}
              >
                Register
              </Button>
            </Box>
          )}

          {/* Enhanced Mobile Cart Icon - Properly responsive for small devices */}
          {isMobile && user && user.role === 'user' && (
            <IconButton 
              color="inherit" 
              component={Link} 
              to="/cart"
              sx={{
                minWidth: { xs: 48, sm: 44 },
                minHeight: { xs: 48, sm: 44 },
                width: { xs: 48, sm: 44 },
                height: { xs: 48, sm: 44 },
                borderRadius: { xs: 1, sm: 2 },
                padding: { xs: '12px', sm: '10px' },
                ml: { xs: 0.5, sm: 1 },
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)'
                },
                '&:active': {
                  backgroundColor: 'rgba(255,255,255,0.2)'
                },
                // Enhanced touch target for mobile
                '@media (max-width: 599px)': {
                  minWidth: '48px !important',
                  minHeight: '48px !important',
                  padding: '12px !important'
                }
              }}
            >
              <Badge 
                badgeContent={getCartItemsCount()} 
                color="secondary"
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: { xs: '0.7rem', sm: '0.75rem' },
                    minWidth: { xs: 16, sm: 18 },
                    height: { xs: 16, sm: 18 },
                    borderRadius: '50%',
                    border: '2px solid white',
                    // Enhanced mobile badge
                    '@media (max-width: 599px)': {
                      fontSize: '0.65rem !important',
                      minWidth: '18px !important',
                      height: '18px !important',
                      top: '8px',
                      right: '8px'
                    }
                  }
                }}
              >
                <ShoppingCart sx={{ 
                  fontSize: { xs: '1.25rem', sm: '1.5rem' }
                }} />
              </Badge>
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Enhanced Mobile Drawer - Properly responsive for small devices */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: isXsScreen ? '100vw' : 320,
            borderRadius: isXsScreen ? 0 : '0 16px 16px 0',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            // Enhanced mobile responsiveness
            '@media (max-width: 599px)': {
              width: '100vw !important',
              borderRadius: '0 !important',
              height: '100vh !important'
            },
            // Better touch scrolling
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch'
          },
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
            // Enhanced mobile backdrop
            '@media (max-width: 599px)': {
              backgroundColor: 'rgba(0,0,0,0.5)'
            }
          }
        }}
      >
        {drawer}
      </Drawer>

      {/* Enhanced Desktop Account Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            mt: 1,
            minWidth: 200
          }
        }}
      >
        {user && (
          <>
            <MenuItem 
              onClick={handleClose}
              sx={{
                py: 2,
                borderBottom: '1px solid rgba(0,0,0,0.05)'
              }}
            >
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  {user.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.role === 'admin' ? 'Administrator' : 'Customer'}
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem 
              onClick={handleLogout}
              sx={{
                py: 2,
                color: 'error.main',
                '&:hover': {
                  backgroundColor: 'error.light',
                  color: 'error.contrastText'
                }
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <LogoutIcon color="inherit" fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </>
        )}
      </Menu>
    </>
  );
};

export default Navbar;