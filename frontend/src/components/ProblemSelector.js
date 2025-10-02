import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

function ProblemSelector({ value, onChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel>Problem</InputLabel>
      <Select value={value} label="Problem" onChange={e => onChange(e.target.value)}>
        <MenuItem value="TSP">Traveling Salesman Problem (TSP)</MenuItem>
        <MenuItem value="Knapsack">Knapsack</MenuItem>
        <MenuItem value="GraphMatching">Graph Matching</MenuItem>
      </Select>
    </FormControl>
  );
}

export default ProblemSelector;
