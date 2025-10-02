import React, { useState } from 'react';
import { 
  Grid, 
  Paper, 
  Tabs, 
  Tab, 
  Box, 
  Card,
  CardContent,
  Typography,
  AppBar,
  Toolbar,
  CssBaseline,
  Container,
  useTheme,
  useMediaQuery,
  alpha,
  styled,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress
} from '@mui/material';

// Styled components for premium look
const PremiumPaper = styled(Paper)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
}));

const GradientAppBar = styled(AppBar)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.9rem',
  minHeight: 60,
  '&.Mui-selected': {
    color: theme.palette.primary.main,
  },
}));

const MetricCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  borderRadius: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const RunButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: 'white',
  fontWeight: 600,
  padding: theme.spacing(1, 3),
  borderRadius: theme.spacing(4),
  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
  '&:hover': {
    boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
    transform: 'translateY(-1px)',
  },
  transition: 'all 0.3s ease',
}));

// Simple icon components using SVG
const SettingsIcon = ({ color = "primary" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
  </svg>
);

const DashboardIcon = ({ color = "primary" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
  </svg>
);

const AnalyticsIcon = ({ color = "primary" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
  </svg>
);

const CheckCircleIcon = ({ color = "primary" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const PlayArrowIcon = ({ color = "primary" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

// Enhanced ProblemSelector Component
function ProblemSelector({ value, onChange }) {
  const theme = useTheme();
  const problems = [
    { value: 'TSP', label: 'Traveling Salesman', description: 'Find the shortest route visiting all cities' },
    { value: 'Knapsack', label: 'Knapsack Problem', description: 'Maximize value within capacity constraints' },
    { value: 'GraphMatching', label: 'Graph Matching', description: 'Find optimal pairings in graphs' },
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Select Optimization Problem
      </Typography>
      <Grid container spacing={3}>
        {problems.map((problem) => (
          <Grid item xs={12} md={4} key={problem.value}>
            <MetricCard 
              sx={{ 
                cursor: 'pointer',
                border: value === problem.value ? `2px solid ${theme.palette.primary.main}` : 'none'
              }}
              onClick={() => onChange(problem.value)}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: theme.palette.primary.main
                  }}
                >
                  <SettingsIcon />
                </Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {problem.label}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {problem.description}
                </Typography>
                {value === problem.value && (
                  <CheckCircleIcon style={{ marginTop: 8, color: theme.palette.primary.main }} />
                )}
              </CardContent>
            </MetricCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// Enhanced DatasetInput Component
function DatasetInput({ problem, value, onChange }) {
  const theme = useTheme();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      alert(`File ${file.name} loaded for ${problem}`);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Dataset Configuration
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <MetricCard>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Manual Input
              </Typography>
              <TextField
                label={`Enter ${problem} dataset (JSON)`}
                multiline
                minRows={6}
                fullWidth
                value={value || ''}
                onChange={e => onChange(e.target.value)}
                sx={{ mb: 2 }}
                variant="outlined"
              />
              <RunButton fullWidth onClick={() => alert('Dataset loaded!')}>
                Load Dataset
              </RunButton>
            </CardContent>
          </MetricCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <MetricCard 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            sx={{
              border: isDragging ? `2px dashed ${theme.palette.primary.main}` : 'none',
              background: isDragging ? `${theme.palette.primary.main}08` : 'none',
            }}
          >
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}10 0%, ${theme.palette.secondary.main}10 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                  color: theme.palette.primary.main
                }}
              >
                <DashboardIcon />
              </Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Drag & Drop Files
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Upload your dataset files or drag them here
              </Typography>
              <Button variant="outlined" component="label">
                Browse Files
                <input type="file" hidden />
              </Button>
            </CardContent>
          </MetricCard>
        </Grid>
      </Grid>
    </Box>
  );
}

// Enhanced StrategySelector Component
function StrategySelector({ problem, value, onChange }) {
  const theme = useTheme();
  const strategyDetails = {
    Greedy: { color: '#4CAF50', description: 'Makes locally optimal choices' },
    Backtracking: { color: '#FF9800', description: 'Explores all possibilities systematically' },
    DivideAndConquer: { color: '#2196F3', description: 'Breaks problem into smaller subproblems' },
    DynamicProgramming: { color: '#9C27B0', description: 'Builds solution using subproblem solutions' },
    BranchAndBound: { color: '#F44336', description: 'Explores promising branches first' },
  };

  const strategies = {
    TSP: ['Greedy', 'Backtracking', 'DivideAndConquer'],
    Knapsack: ['Greedy', 'DynamicProgramming', 'Backtracking', 'BranchAndBound'],
    GraphMatching: ['Greedy'],
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Optimization Strategy
      </Typography>
      <Grid container spacing={2}>
        {strategies[problem].map((strategyName) => (
          <Grid item xs={12} md={6} key={strategyName}>
            <MetricCard 
              sx={{ 
                cursor: 'pointer',
                border: value === strategyName ? `2px solid ${strategyDetails[strategyName]?.color || theme.palette.primary.main}` : 'none'
              }}
              onClick={() => onChange(strategyName)}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: strategyDetails[strategyName]?.color,
                      mr: 2,
                    }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {strategyName}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {strategyDetails[strategyName]?.description}
                </Typography>
                {value === strategyName && (
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <CheckCircleIcon style={{ color: strategyDetails[strategyName]?.color, fontSize: 16, marginRight: 8 }} />
                    <Typography variant="body2" sx={{ color: strategyDetails[strategyName]?.color }}>
                      Selected
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </MetricCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// Enhanced ResultsViewer Component
function ResultsViewer({ problem, dataset, strategy, results, setResults }) {
  const theme = useTheme();

  const handleRun = () => {
    setResults({
      solution: 'A → C → B → D → A',
      score: Math.floor(Math.random() * 100),
      time: (Math.random() * 0.01).toFixed(4),
      iterations: Math.floor(Math.random() * 1000),
      status: 'Optimal',
    });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Optimization Results
        </Typography>
        <RunButton startIcon={<PlayArrowIcon />} onClick={handleRun}>
          Run Optimization
        </RunButton>
      </Box>

      {results ? (
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <MetricCard>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Solution Details
                </Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Metric</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Solution</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace' }}>{results.solution}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Score</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              background: results.score > 75 ? '#4CAF50' : results.score > 50 ? '#FF9800' : '#F44336',
                              mr: 1,
                            }}
                          />
                          {results.score}
                        </Box>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Time (s)</TableCell>
                      <TableCell>{results.time}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Iterations</TableCell>
                      <TableCell>{results.iterations}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Status</TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            display: 'inline-flex',
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            background: results.status === 'Optimal' ? '#4CAF5020' : '#FF980020',
                            color: results.status === 'Optimal' ? '#4CAF50' : '#FF9800',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                          }}
                        >
                          {results.status}
                        </Box>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </MetricCard>
          </Grid>
          <Grid item xs={12} lg={4}>
            <MetricCard>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Performance Metrics
                </Typography>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Box
                    sx={{
                      position: 'relative',
                      display: 'inline-flex',
                      mb: 2,
                    }}
                  >
                    <CircularProgress
                      variant="determinate"
                      value={results.score}
                      size={120}
                      thickness={4}
                      sx={{ color: theme.palette.primary.main }}
                    />
                    <Box
                      sx={{
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        position: 'absolute',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h5" component="div" sx={{ fontWeight: 700 }}>
                        {results.score}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Optimization Score
                  </Typography>
                </Box>
              </CardContent>
            </MetricCard>
          </Grid>
        </Grid>
      ) : (
        <MetricCard>
          <CardContent sx={{ p: 6, textAlign: 'center' }}>
            <Box sx={{ color: 'text.secondary', mb: 2 }}>
              <AnalyticsIcon style={{ fontSize: 64 }} />
            </Box>
            <Typography variant="h6" gutterBottom>
              No Results Yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Configure your problem, dataset, and strategy, then click "Run Optimization" to see results
            </Typography>
          </CardContent>
        </MetricCard>
      )}
    </Box>
  );
}

// Main Dashboard Component
function Dashboard() {
  const [tab, setTab] = useState(0);
  const [problem, setProblem] = useState('TSP');
  const [dataset, setDataset] = useState(null);
  const [strategy, setStrategy] = useState('Greedy');
  const [results, setResults] = useState(null);
  const theme = useTheme();

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <CssBaseline />
      <GradientAppBar position="static" elevation={0}>
        <Toolbar>
          <Box sx={{ color: 'white', mr: 2 }}>
            <DashboardIcon />
          </Box>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Optimization Studio
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Premium Algorithm Platform
          </Typography>
        </Toolbar>
      </GradientAppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PremiumPaper elevation={0}>
          <Tabs 
            value={tab} 
            onChange={(e, v) => setTab(v)} 
            centered
            sx={{
              borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              '& .MuiTabs-indicator': {
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                height: 3,
              }
            }}
          >
            <StyledTab icon={<SettingsIcon />} label="Problem Setup" />
            <StyledTab icon={<DashboardIcon />} label="Dataset" />
            <StyledTab icon={<AnalyticsIcon />} label="Strategy" />
            <StyledTab icon={<CheckCircleIcon />} label="Results" />
          </Tabs>
          
          <Box sx={{ p: { xs: 2, md: 4 } }}>
            {tab === 0 && (
              <ProblemSelector value={problem} onChange={setProblem} />
            )}
            {tab === 1 && (
              <DatasetInput problem={problem} value={dataset} onChange={setDataset} />
            )}
            {tab === 2 && (
              <StrategySelector problem={problem} value={strategy} onChange={setStrategy} />
            )}
            {tab === 3 && (
              <ResultsViewer 
                problem={problem} 
                dataset={dataset} 
                strategy={strategy} 
                results={results} 
                setResults={setResults} 
              />
            )}
          </Box>
        </PremiumPaper>
      </Container>
    </Box>
  );
}

export default Dashboard;