// controllers/auth.controller.js
import db from '../config/db.config.js'; // นำเข้า Connection Pool
import bcrypt from 'bcryptjs';

export const register = async (req, res) => {
    try {
        const { name, email, pass } = req.body;

        // 1. ตรวจสอบว่ามีอีเมลนี้อยู่แล้วหรือไม่
        const [existingMember] = await db.query('SELECT email FROM member WHERE email = ?', [email]);
        
        if (existingMember.length > 0) {
            return res.status(400).json({ message: 'Email already registered.' });
        }

        // 2. เข้ารหัสรหัสผ่านด้วย bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(pass, salt);

        // 3. สร้างสมาชิกใหม่และบันทึกใน MySQL
        const insertQuery = 'INSERT INTO member (name, email, pass) VALUES (?, ?, ?)';
        const [result] = await db.query(insertQuery, [name, email, hashedPassword]);

        // 4. ส่งคำตอบสำเร็จ
        res.status(201).json({ 
            message: 'Registration successful!', 
            member: { id: result.insertId, name, email }
        });

    } catch (error) {
        console.error("Registration Error:", error);
        // ตรวจสอบ Unique Constraint Error ในกรณีที่พลาดจากขั้นตอนที่ 1
        if (error.code === 'ER_DUP_ENTRY') { 
            return res.status(400).json({ message: 'Email already registered.' });
        }
        res.status(500).json({ message: 'Server error during registration.' });
    }
};

// controllers/auth.controller.js (ต่อจากโค้ดด้านบน)
// ...

export const login = async (req, res) => {
    try {
        const { email, pass } = req.body;

        // 1. ค้นหาสมาชิกด้วยอีเมล
        const [rows] = await db.query('SELECT id, name, email, pass FROM member WHERE email = ?', [email]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Invalid Credentials.' });
        }
        
        const member = rows[0];

        // 2. เปรียบเทียบรหัสผ่านที่ให้มากับรหัสผ่านที่ถูก hash ใน DB
        const isMatch = await bcrypt.compare(pass, member.pass);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials.' });
        }

        // 3. (Optional) สร้างและส่ง JWT Token 
        // ... โค้ด JWT ...

        // 4. ส่งคำตอบสำเร็จ
        res.status(200).json({ 
            message: 'Login successful!', 
            member: { id: member.id, name: member.name, email: member.email }
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: 'Server error during login.' });
    }
};