import React from 'react';
import { Box, Typography, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function ResultsViewer({ problem, dataset, strategy, results, setResults }) {
  const handleRun = () => {
    // Placeholder: In real app, call backend API
    setResults({
      solution: 'Sample Solution',
      score: Math.floor(Math.random() * 100),
      time: (Math.random() * 0.01).toFixed(4)
    });
  };

  return (
    <Box>
      <Button variant="contained" onClick={handleRun} sx={{ mb: 2 }}>
        Run Optimization
      </Button>
      {results && (
        <>
          <Typography variant="h6">Results</Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Solution</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Time (s)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>{results.solution}</TableCell>
                <TableCell>{results.score}</TableCell>
                <TableCell>{results.time}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </>
      )}
    </Box>
  );
}

export default ResultsViewer;
