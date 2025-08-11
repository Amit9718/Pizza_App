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
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
  Avatar,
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

const ResponsiveNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const theme = useTheme();
  
  // Perfect responsive breakpoints
  const isXsScreen = useMediaQuery('(max-width: 599px)'); // Mobile phones
  const isMobile = useMediaQuery('(max-width: 1199px)'); // All mobile devices
  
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

  // Mobile drawer content
  const drawer = (
    <Box 
      sx={{ 
        width: isXsScreen ? '100vw' : 320,
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Drawer Header */}
      <Box sx={{ 
        p: 3, 
        textAlign: 'center', 
        backgroundColor: '#ff6b35', 
        color: 'white',
        position: 'relative',
        minHeight: 120
      }}>
        {/* Close button for mobile */}
        {isXsScreen && (
          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: 'white',
              minWidth: 48,
              minHeight: 48,
              backgroundColor: 'rgba(255,255,255,0.1)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.2)'
              }
            }}
          >
            <CloseIcon />
          </IconButton>
        )}
        
        <Avatar
          sx={{
            width: 60,
            height: 60,
            mx: 'auto',
            mb: 1,
            backgroundColor: 'rgba(255,255,255,0.2)'
          }}
        >
          <img 
            src="/images/pizza-placeholder.svg" 
            alt="Pizza Logo" 
            style={{ width: 40, height: 40 }}
          />
        </Avatar>
        
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
          Pizza App
        </Typography>
        
        {user && (
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5 }}>
              Welcome back!
            </Typography>
            <Chip 
              label={user.name} 
              size="small" 
              sx={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '0.75rem'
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
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar 
          sx={{ 
            minHeight: { xs: 88, sm: 96, md: 104 }, // EXTRA thick on mobile
            height: { xs: 88, sm: 96, md: 104 }, // Fixed height for consistency
            px: { xs: 2.5, sm: 3, md: 4 },
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            maxWidth: '100vw',
            overflow: 'hidden',
            gap: { xs: 2, sm: 2.5, md: 3 }, // More generous spacing
            py: 0 // Remove vertical padding to maximize thickness
          }}
        >
          {/* Mobile menu button */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open navigation menu"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ 
                mr: 1,
                minWidth: 48,
                minHeight: 48,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo and Title */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            flexGrow: 1,
            minWidth: 0 // Allows text truncation
          }}>
            <Avatar
              component={Link}
              to="/"
              sx={{
                width: { xs: 36, sm: 40 },
                height: { xs: 36, sm: 40 },
                backgroundColor: 'rgba(255,255,255,0.1)',
                mr: { xs: 1.5, sm: 2 },
                cursor: 'pointer',
                flexShrink: 0,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.2)'
                }
              }}
            >
              <img 
                src="/images/pizza-placeholder.svg" 
                alt="Pizza Logo" 
                style={{ 
                  width: isXsScreen ? 22 : 24, 
                  height: isXsScreen ? 22 : 24
                }}
              />
            </Avatar>

            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                textDecoration: 'none',
                color: 'inherit',
                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
                fontWeight: 700,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                minWidth: 0,
                '&:hover': {
                  opacity: 0.8
                }
              }}
            >
              Pizza App
            </Typography>
          </Box>

          {/* Desktop Navigation - ONLY show on very large screens ≥ 1400px */}
          {user && (
            <Box sx={{ 
              display: 'none', // Hide by default
              '@media (min-width: 1400px)': {
                display: 'flex !important'
              },
              alignItems: 'center', 
              gap: 0.5,
              ml: 1
            }}>
              {user.role === 'user' && (
                <>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/dashboard" 
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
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
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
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
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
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
                      minWidth: 40,
                      minHeight: 40,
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
                          fontSize: '0.65rem',
                          minWidth: 16,
                          height: 16
                        }
                      }}
                    >
                      <ShoppingCart sx={{ fontSize: '1.1rem' }} />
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
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    ADMIN
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/orders" 
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    ORDERS
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/inventory" 
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    INVENTORY
                  </Button>
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/admin/users" 
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      px: 0.5,
                      py: 0.5,
                      minWidth: 'auto',
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    USERS
                  </Button>
                </>
              )}

              <IconButton
                size="small"
                aria-label="account menu"
                onClick={handleMenu}
                color="inherit"
                sx={{
                  minWidth: 40,
                  minHeight: 40,
                  ml: 0.5,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                <AccountCircle sx={{ fontSize: '1.25rem' }} />
              </IconButton>
            </Box>
          )}

          {/* Desktop Login/Register - ONLY show on very large screens ≥ 1400px */}
          {!user && (
            <Box sx={{ 
              display: 'none', // Hide by default
              '@media (min-width: 1400px)': {
                display: 'flex !important'
              },
              gap: 1, 
              ml: 2
            }}>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login" 
                size="small"
                sx={{
                  fontSize: '0.8rem',
                  px: 1.5,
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
                  fontSize: '0.8rem',
                  px: 1.5,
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

          {/* Mobile Cart Icon */}
          {isMobile && user && user.role === 'user' && (
            <IconButton 
              color="inherit" 
              component={Link} 
              to="/cart"
              sx={{
                minWidth: 48,
                minHeight: 48,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              <Badge 
                badgeContent={getCartItemsCount()} 
                color="secondary"
              >
                <ShoppingCart />
              </Badge>
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: isXsScreen ? '100vw' : 320,
            borderRadius: isXsScreen ? 0 : '0 16px 16px 0'
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop Account Menu */}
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
      >
        {user && (
          <>
            <MenuItem onClick={handleClose}>
              <Typography variant="body2">
                {user.name} ({user.role})
              </Typography>
            </MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </>
        )}
      </Menu>
    </>
  );
};

export default ResponsiveNavbar;