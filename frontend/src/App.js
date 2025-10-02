import React from 'react';
import { CssBaseline, Container, Typography, Box } from '@mui/material';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" align="center" gutterBottom>
            Combinatorial Optimization Framework
          </Typography>
          <Dashboard />
        </Box>
      </Container>
    </>
  );
}

export default App;
