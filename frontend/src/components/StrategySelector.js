import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const strategies = {
  TSP: ['Greedy', 'Backtracking', 'DivideAndConquer'],
  Knapsack: ['Greedy', 'DynamicProgramming', 'Backtracking', 'BranchAndBound'],
  GraphMatching: ['Greedy']
};

function StrategySelector({ problem, value, onChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel>Strategy</InputLabel>
      <Select value={value} label="Strategy" onChange={e => onChange(e.target.value)}>
        {strategies[problem].map(s => (
          <MenuItem key={s} value={s}>{s}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default StrategySelector;
