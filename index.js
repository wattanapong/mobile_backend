// server.js
import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import db from './config/db.config.js'; // นำเข้า pool เพื่อให้มั่นใจว่าการเชื่อมต่อเกิดขึ้น

dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); 

// Routes
app.use('/api/auth', authRoutes);

// Server Start
// ตรวจสอบการเชื่อมต่อ DB โดยลอง Query ง่ายๆ ก่อนเริ่ม Server (ทางเลือก)
db.getConnection()
    .then(connection => {
        console.log('MySQL Pool Connected Successfully.');
        connection.release(); // ปล่อย connection กลับสู่ pool

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('MySQL connection error:', err.message);
        process.exit(1); 
    });