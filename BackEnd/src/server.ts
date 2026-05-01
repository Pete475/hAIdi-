//TS types to strongly type the req and res objects
import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import journalRoutes from './routes/journalRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import summarizeRoutes from './routes/summarizeRoutes'; 
//import authRoutes from './routes/authRoutes'; //import once updated with Ansara's code

//ts convention is to put config folder inside src folder
//do i need to import database here?
//import pool from './config/connect'; // or wherever your db pool is defined

dotenv.config(); 

const app = express();
// allow frontend and backend to be run together with Cross-Origin Resource Sharing (CORS)
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

app.use(express.json()); // Middleware to parse incoming JSON data in request bodies

// define routes
app.use('/api/journal', journalRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/summarize', summarizeRoutes); 
//app.use('/api/auth', authRoutes);

// Global 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global Error Handler
interface CustomError extends Error {
  status?: number;
}
//do we need a next func here?
app.use((err: CustomError, _req: Request, res: Response) => {
  console.error('Internal Error:', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

//did we say to set this strictly equal to 3000?
const PORT = process.env.PORT || 3000;
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

//WHICH IS BETTER TO USE, THIS ONE OR THE SIMPLER SERVER START ABOVE?
//connect to DB, then start server; NEED TO SET UP DB FIRST"
// async function startServer() {
//   try {
//     await connect.connectToServer();
//     app.listen(PORT, () => {
//       console.log(`Server is running on port ${PORT}`);
//     });
//   } catch (err) {
//     //added error.message
//     console.error(`Failed to start server due to DB connection error.`, err.message);
//   }
// }
// startServer();
  