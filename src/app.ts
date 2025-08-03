import express from 'express';
import  connectDB  from './database/mongo';
import userRoutes from './routes/user.routes';
import { errorHandler } from './middlewares/errorHandler';
import { env } from './config/env';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api', userRoutes);

// Error handling
app.use(errorHandler);

// Start server
const PORT = env.PORT;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running on http://localhost:${PORT}`);
});