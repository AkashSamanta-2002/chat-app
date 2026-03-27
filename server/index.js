import connectDB from './src/db/db.js';
import server from './src/app.js';

const PORT = process.env.PORT || 8000;

// Database connection
connectDB();

server.listen(PORT, () => {
    console.log(`Server is listening to: http://localhost:${PORT}`)
})