import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Typography, Box, Button, CircularProgress } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const VerifyEmail = () => {
  const { token } = useParams();
  const { verifyEmail } = useAuth();
  const [status, setStatus] = useState('verifying'); // verifying, success, error

  useEffect(() => {
    const verify = async () => {
      const result = await verifyEmail(token);
      setStatus(result.success ? 'success' : 'error');
    };
    
    verify();
  }, [token, verifyEmail]);

  return (
    <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
      {status === 'verifying' && (
        <Box>
          <CircularProgress />
          <Typography variant="h5" sx={{ mt: 2 }}>
            Verifying your email...
          </Typography>
        </Box>
      )}
      
      {status === 'success' && (
        <Box>
          <Typography variant="h4" color="success.main" gutterBottom>
            Email Verified Successfully!
          </Typography>
          <Typography variant="body1" gutterBottom>
            Your email has been verified. You can now login to your account.
          </Typography>
          <Button
            component={Link}
            to="/login"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Go to Login
          </Button>
        </Box>
      )}
      
      {status === 'error' && (
        <Box>
          <Typography variant="h4" color="error.main" gutterBottom>
            Verification Failed
          </Typography>
          <Typography variant="body1" gutterBottom>
            The verification link is invalid or has expired.
          </Typography>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Register Again
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default VerifyEmail;