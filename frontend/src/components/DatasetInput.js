import React from 'react';
import { TextField, Button, Box } from '@mui/material';

function DatasetInput({ problem, value, onChange }) {
  // For demo, just a text field. In real app, add file upload, parsing, etc.
  return (
    <Box>
      <TextField
        label={`Enter ${problem} dataset (JSON)`}
        multiline
        minRows={4}
        fullWidth
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={() => alert('Dataset loaded!')}>Load Dataset</Button>
    </Box>
  );
}

export default DatasetInput;
