import { useTheme, useMediaQuery } from '@mui/material/styles';

/**
 * Custom hook for responsive design utilities
 * Provides consistent breakpoint detection across the app
 */
export const useResponsive = () => {
  const theme = useTheme();
  
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // < 600px
  const isTablet = useMediaQuery(theme.breakpoints.down('md')); // < 900px
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg')); // >= 1200px
  
  const isSmallMobile = useMediaQuery('(max-width:480px)');
  const isLandscape = useMediaQuery('(orientation: landscape)');
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');
  
  // Get responsive values based on current breakpoint
  const getResponsiveValue = (values) => {
    if (typeof values === 'object') {
      if (isMobile && values.mobile !== undefined) return values.mobile;
      if (isTablet && values.tablet !== undefined) return values.tablet;
      if (isDesktop && values.desktop !== undefined) return values.desktop;
      return values.default || values.mobile || values.tablet || values.desktop;
    }
    return values;
  };
  
  // Get responsive spacing
  const getSpacing = (mobile = 1, tablet = 2, desktop = 3) => {
    if (isMobile) return mobile;
    if (isTablet) return tablet;
    return desktop;
  };
  
  // Get responsive font size
  const getFontSize = (mobile = '0.875rem', tablet = '1rem', desktop = '1.125rem') => {
    if (isMobile) return mobile;
    if (isTablet) return tablet;
    return desktop;
  };
  
  // Get responsive button size
  const getButtonSize = (mobileSize = 'large', desktopSize = 'medium') => {
    return isMobile ? mobileSize : desktopSize;
  };
  
  // Get responsive container max width
  const getContainerMaxWidth = () => {
    if (isMobile) return 'sm';
    if (isTablet) return 'md';
    return 'lg';
  };
  
  // Get responsive grid spacing
  const getGridSpacing = () => {
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };
  
  // Get responsive card padding
  const getCardPadding = () => {
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };
  
  return {
    // Breakpoint flags
    isMobile,
    isTablet,
    isDesktop,
    isSmallMobile,
    isLandscape,
    isTouchDevice,
    
    // Utility functions
    getResponsiveValue,
    getSpacing,
    getFontSize,
    getButtonSize,
    getContainerMaxWidth,
    getGridSpacing,
    getCardPadding,
    
    // Common responsive styles
    responsiveStyles: {
      container: {
        px: { xs: 1, sm: 2, md: 3 },
        mt: { xs: 2, sm: 4 },
        mb: { xs: 2, sm: 4 }
      },
      card: {
        p: { xs: 2, sm: 3, md: 4 },
        mb: { xs: 1, sm: 2 }
      },
      button: {
        minHeight: { xs: 48, sm: 'auto' },
        fontSize: { xs: '0.875rem', sm: '1rem' }
      },
      typography: {
        h1: { fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } },
        h2: { fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' } },
        h3: { fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' } },
        h4: { fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' } },
        h5: { fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' } },
        h6: { fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' } }
      }
    }
  };
};

export default useResponsive;