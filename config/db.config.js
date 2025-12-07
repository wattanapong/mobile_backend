// config/db.config.js
import mysql from 'mysql2/promise'; // ใช้เวอร์ชัน promise เพื่อให้ทำงานกับ async/await ได้ง่าย
import dotenv from 'dotenv';

dotenv.config();

// สร้าง Connection Pool
const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ฟังก์ชันสำหรับสร้างตาราง Member หากยังไม่มี
async function createMemberTable() {
    const createTableQuery = `
    CREATE TABLE IF NOT EXISTS member (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        pass VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    try {
        await pool.query(createTableQuery);
        console.log("MySQL 'member' table checked/created successfully.");
    } catch (err) {
        console.error("Error creating 'member' table:", err.message);
    }
}

// เรียกใช้ฟังก์ชันเมื่อเริ่มต้น
createMemberTable();

export default pool;