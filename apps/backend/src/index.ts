import express, { Request, Response, NextFunction } from 'express';
import { HealthResponse, ApiResponse, APP_VERSION } from 'shared';

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// CORS middleware for development
app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  const response: HealthResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: APP_VERSION
  };
  res.json(response);
});

// API Routes
app.get('/api/users', (req: Request, res: Response) => {
  const response: ApiResponse<any[]> = {
    data: [
      {
        id: '1',
        email: 'user@example.com',
        name: 'John Doe',
        createdAt: new Date().toISOString()
      }
    ],
    error: null,
    timestamp: new Date().toISOString()
  };
  res.json(response);
});

app.get('/api/users/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const response: ApiResponse<any> = {
    data: {
      id,
      email: 'user@example.com',
      name: 'John Doe',
      createdAt: new Date().toISOString()
    },
    error: null,
    timestamp: new Date().toISOString()
  };
  res.json(response);
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({
    data: null,
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    data: null,
    error: 'Not found',
    timestamp: new Date().toISOString()
  });
});

const server = app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
  console.log(`Health check: http://localhost:${port}/health`);
});

export default app;
